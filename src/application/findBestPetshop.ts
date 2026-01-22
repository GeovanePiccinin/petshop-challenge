import { PetShop, ServiceOrder } from "../domain/types.ts";
import { RankingStrategy } from "../selection/RankingStrategy.ts";
import { getDayType } from "../utils/utils.ts";
import { calculatePetshopCost } from "../pricing/PriceCalculator.ts";

export function findBestPetshop(
  petshops: PetShop[],
  orders: ServiceOrder[],
  date: Date,
  strategy: RankingStrategy,
): PetShop {
  const dayType = getDayType(date);

  const evaluated = petshops.map((p) => ({
    petshop: p,
    cost: calculatePetshopCost(p, orders, dayType),
  }));

  return strategy.rank(evaluated);
}
