import { PetShop, RawPetShop } from "../domain/types.ts";

export const petshops: PetShop[] = [
  {
    name: "Meu Canino Feliz",
    distance: 2,
    services: {
      "Dog Bath": {
        title: "Dog Bath",
        prices: {
          weekday: { small: 20, big: 40 },
          weekend: { small: 24, big: 48 },
        },
      },
    },
  },
  {
    name: "Meu Canino Feliz Clone",
    distance: 1.3,
    services: {
      "Dog Bath": {
        title: "Dog Bath",
        prices: {
          weekday: { small: 20, big: 40 },
          weekend: { small: 20, big: 40 },
        },
      },
    },
  },
  {
    name: "Vai Rex",
    distance: 1.7,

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

    services: {
      "Dog Bath": {
        title: "Dog Bath",
        prices: {
          weekday: { small: 30, big: 45 },
          weekend: { small: 30, big: 45 },
        },
      },
    },
  },
];

export const rawPetshops: RawPetShop[] = [
  {
    name: "Meu Canino Feliz",
    distance: 2,
    services: {
      "Dog Bath": {
        pricePolicy: "weekend-tax",
        weekendTax: 20,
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

    services: {
      "Dog Bath": {
        pricePolicy: "weekday-weekend",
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

    services: {
      "Dog Bath": {
        pricePolicy: "single-price",
        title: "Dog Bath",
        prices: {
          weekday: { small: 30, big: 45 },
        },
      },
    },
  },
];
