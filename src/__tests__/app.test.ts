import { describe, it, expect } from "@jest/globals";
import { getDayType } from "../utils/utils.ts";
import { calculateServiceCost } from "../pricing/PriceCalculator.ts";
import { calculatePetshopCost } from "../pricing/PriceCalculator.ts";
import { PetShop, ServiceOrder } from "../domain/types.ts";
import { findBestPetshop } from "../application/findBestPetshop.ts";
import { CheapestThenClosest } from "../selection/CheapestThenClosest.ts";
import { petshops } from "./petshops.mock.ts";

describe("getDayType", () => {
  it("returns weekday for a weekday date", () => {
    const date = new Date("2018/08/01"); // quarta
    expect(getDayType(date)).toBe("weekday");
  });

  it("returns weekend for saturday", () => {
    const date = new Date("2018/08/04");
    expect(getDayType(date)).toBe("weekend");
  });
});

describe("calculateServiceCost", () => {
  it("calculates cost for small and big dogs on a weekday", () => {
    const service = {
      title: "Dog Bath",
      prices: {
        weekday: { small: 20, big: 40 },
        weekend: { small: 24, big: 48 },
      },
    };

    const order = {
      title: "Dog Bath",
      pets: { small: 2, big: 1 },
    };

    const cost = calculateServiceCost(service, order, "weekday");

    expect(cost).toBe(80); // 2*20 + 1*40
  });

  it("calculates cost for small and big dogs on a weekend", () => {
    const service = {
      title: "Dog Bath",
      prices: {
        weekday: { small: 20, big: 40 },
        weekend: { small: 24, big: 48 },
      },
    };

    const order = {
      title: "Dog Bath",
      pets: { small: 2, big: 1 },
    };

    const cost = calculateServiceCost(service, order, "weekend");

    expect(cost).toBe(96); // 2*20 + 1*40
  });
});

describe("calculatePetshopCost", () => {
  it("sums the cost of all requested services on weekday", () => {
    const orders: ServiceOrder[] = [
      {
        title: "Dog Bath",
        pets: { small: 1, big: 1 },
      },
    ];

    const cost = calculatePetshopCost(petshops[0], orders, "weekday");

    expect(cost).toBe(60);
  });

  it("sums the cost of all requested services on weekend", () => {
    const orders: ServiceOrder[] = [
      {
        title: "Dog Bath",
        pets: { small: 1, big: 1 },
      },
    ];

    const cost = calculatePetshopCost(petshops[0], orders, "weekend");

    expect(cost).toBe(96);
  });

  it("ignores services not offered by the petshop", () => {
    const orders = [{ title: "Dog vaccine", pets: { small: 1, big: 1 } }];

    const cost = calculatePetshopCost(petshops[0], orders, "weekday");

    expect(cost).toBe(0);
  });
});

describe("findBestPetshop", () => {
  it("chooses the cheapest petshop", () => {
    const orders = [{ title: "Dog Bath", pets: { small: 1, big: 1 } }];

    const best = findBestPetshop(
      petshops,
      orders,
      new Date("2018/08/01"),
      new CheapestThenClosest(),
    );

    expect(best.name).toBe("Meu Canino Feliz Clone");
  });

  it("breaks ties by choosing the closest petshop", () => {
    const petshops: PetShop[] = [
      {
        name: "Meu Canino Feliz",
        distance: 2,
        pricePolicy: "weekday-weekend",
        weekendTax: 20,
        services: {
          "Dog Bath": {
            title: "Dog Bath",
            prices: {
              weekday: { small: 15, big: 50 },
              weekend: { small: 20, big: 55 },
            },
          },
        },
      },
      {
        name: "Vai Rex",
        distance: 1.7,
        pricePolicy: "weekday-weekend",
        services: {
          "Dog Bath": {
            title: "Dog Bath",
            prices: {
              weekday: { small: 15, big: 50 },
              weekend: { small: 20, big: 55 },
            },
          },
        },
      },
    ];

    const orders: ServiceOrder[] = [
      { title: "Dog Bath", pets: { small: 1, big: 1 } },
    ];

    const best = findBestPetshop(
      petshops,
      orders,
      new Date("2018/08/01"),
      new CheapestThenClosest(),
    );

    expect(best.name).toBe("Vai Rex");
  });
});
