import {
  RawService,
  Service,
  PetSize,
  PetQuantity,
  RawPetShop,
  PetShop,
} from "../domain/types.ts";

export function normalizeService(raw: RawService): Service {
  const { title, pricePolicy, prices, weekendTax } = raw;

  const weekdayPrices = prices.weekday;
  if (!weekdayPrices.small || !weekdayPrices.big) {
    throw new Error("Weekday prices must have 'small' and 'big' values");
  }
  const validWeekdayPrices = weekdayPrices as Record<PetSize, number>;

  let weekendPrices: PetQuantity;

  if (pricePolicy === "weekday-weekend") {
    weekendPrices = prices.weekend!;
  } else if (pricePolicy === "single-price") {
    weekendPrices = { ...weekdayPrices };
  } else if (pricePolicy === "weekend-tax") {
    const tax = weekendTax ?? 0;
    if (!weekdayPrices.small || !weekdayPrices.big) {
      throw new Error(
        "Weekday prices must have 'small' and 'big' values for weekend-tax policy",
      );
    }
    weekendPrices = {
      small: weekdayPrices.small * (1 + tax / 100),
      big: weekdayPrices.big * (1 + tax / 100),
    };
  } else {
    throw new Error(`Unknown pricePolicy: ${pricePolicy}`);
  }

  if (!weekendPrices.small || !weekendPrices.big) {
    throw new Error("Weekend prices must have 'small' and 'big' values");
  }
  const validWeekendPrices = weekendPrices as Record<PetSize, number>;

  return {
    title,
    prices: {
      weekday: validWeekdayPrices,
      weekend: validWeekendPrices,
    },
  };
}

export function normalizePetshops(rawData: RawPetShop[]): PetShop[] {
  return rawData.map((raw) => ({
    ...raw,
    services: Object.entries(raw.services).reduce(
      (acc, [key, service]) => {
        acc[service.title] = normalizeService(service);
        return acc;
      },
      {} as Record<string, Service>,
    ),
  }));
}
