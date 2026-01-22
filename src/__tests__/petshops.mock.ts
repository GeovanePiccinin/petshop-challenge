import { PetShop } from "../domain/types.ts";
export const petshops: PetShop[] = [
  {
    name: "Meu Canino Feliz",
    distance: 2,
    pricePolicy: "weekend-tax",
    weekendTax: 20,
    services: {
      "Dog Bath": {
        title: "Dog Bath",
        prices: {
          weekday: { small: 20, big: 40 },
        },
      },
    },
  },
  {
    name: "Meu Canino Feliz Clone",
    distance: 1.3,
    pricePolicy: "weekend-tax",
    weekendTax: 20,
    services: {
      "Dog Bath": {
        title: "Dog Bath",
        prices: {
          weekday: { small: 20, big: 40 },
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
  {
    name: "Chow Chawgas",
    distance: 0.8,
    pricePolicy: "single-price",
    services: {
      "Dog Bath": {
        title: "Dog Bath",
        prices: {
          weekday: { small: 30, big: 45 },
        },
      },
    },
  },
];
