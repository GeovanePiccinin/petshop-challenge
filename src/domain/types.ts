export type DayType = "weekday" | "weekend";
export type PetSize = "small" | "big";
export type ServiceName = string;

export interface RawService {
  title: string;
  pricePolicy: PricePolicy;
  prices: {
    weekday: PetQuantity;
    weekend?: PetQuantity;
  };
  weekendTax?: number;
}

export interface Service {
  title: string;
  prices: {
    weekday: Record<PetSize, number>;
    weekend: Record<PetSize, number>;
  };
}

export type PetQuantity = Partial<Record<PetSize, number>>;

export interface ServiceOrder {
  title: string;
  pets?: PetQuantity;
}

export type PricePolicy = "weekend-tax" | "weekday-weekend" | "single-price";

export interface RawPetShop {
  name: string;
  distance: number;
  services: Record<string, RawService>;
}

// Base interface for common properties
export interface PetShop {
  name: string;
  distance: number;
  services: Record<string, Service>;
}
