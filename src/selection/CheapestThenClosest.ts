import { RankingStrategy } from "./RankingStrategy.ts";
import { PetShop } from "../domain/types.ts";

export class CheapestThenClosest implements RankingStrategy {
  rank(entries: { petshop: PetShop; cost: number }[]) {
    return entries.sort((a, b) =>
      a.cost !== b.cost
        ? a.cost - b.cost
        : a.petshop.distance - b.petshop.distance,
    )[0].petshop;
  }
}
