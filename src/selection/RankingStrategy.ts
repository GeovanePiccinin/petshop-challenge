import { PetShop } from "../domain/types.ts";

export interface RankingStrategy {
  rank(petshops: { petshop: PetShop; cost: number }[]): PetShop;
}
