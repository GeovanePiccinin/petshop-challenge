export type DayType = "weekday" | "weekend";
export type PetSize = "small" | "big";
export type ServiceName = string;

export type PriceTable = {
  [D in DayType]?: {
    [S in PetSize]: number;
  };
};

export interface Service {
  title: ServiceName;
  prices: PriceTable;
}

export type PetQuantity = Partial<Record<PetSize, number>>;

export interface ServiceOrder {
  title: string;
  pets?: PetQuantity;
}

export type PricePolicy = "weekend-tax" | "weekday-weekend" | "single-price";

// Base interface for common properties
interface BasePetShop {
  name: string;
  distance: number;
  services: Record<string, Service>;
}

// Specific types for each policy
interface WeekendTaxShop extends BasePetShop {
  pricePolicy: PricePolicy;
  weekendTax: number; // weekendTax is required ONLY when pricePolicy is "weekend-tax"
}

interface WeekdayWeekendShop extends BasePetShop {
  pricePolicy: PricePolicy;
  // No extra fields needed at the top level based on your data
}

interface SinglePriceShop extends BasePetShop {
  pricePolicy: PricePolicy;
  // No extra fields needed at the top level based on your data
}

// Final exported type as a Discriminated Union
export type PetShop = WeekendTaxShop | WeekdayWeekendShop | SinglePriceShop;
