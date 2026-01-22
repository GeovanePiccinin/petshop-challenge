import petshops from "./data/petshops.json" with { type: "json" };
import { findBestPetshop } from "./application/findBestPetshop.ts";
import { CheapestThenClosest } from "./selection/CheapestThenClosest.ts";
import type { PetShop } from "./domain/types.ts";

const date = new Date("2018-08-03");

const orders = [
  {
    title: "Dog Bath",
    pets: { small: 3, big: 5 },
  },
];

const best = findBestPetshop(
  petshops as PetShop[],
  orders,
  date,
  new CheapestThenClosest(),
);

console.log(best.name);
