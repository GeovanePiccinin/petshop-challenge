import { PetShop, Service, ServiceOrder, DayType } from "../domain/types.ts";

export function calculateServiceCost(
  service: Service,
  order: ServiceOrder,
  dayType: DayType,
): number {
  if (!order.pets) return 0;
  return (
    (order.pets.small ?? 0) * (service.prices[dayType]?.small ?? 0) +
    (order.pets.big ?? 0) * (service.prices[dayType]?.big ?? 0)
  );
}

export function calculatePetshopCost(
  petshop: PetShop,
  orders: ServiceOrder[],
  dayType: DayType,
): number {
  return orders.reduce((total, order) => {
    const service = petshop.services[order.title];
    if (!service) return total;
    return total + calculateServiceCost(service, order, dayType);
  }, 0);
}
