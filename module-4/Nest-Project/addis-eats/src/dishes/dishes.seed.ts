import type { Dish } from './dishes.types.js';

export const DISH_SEED: Dish[] = [
  { id: 1, restaurantId: 1, name: 'Doro Wat', priceSantim: 65000, isVegetarian: false },
  { id: 2, restaurantId: 1, name: 'Shiro Tagabino', priceSantim: 28000, isVegetarian: true },
  { id: 3, restaurantId: 2, name: 'Beyaynetu', priceSantim: 35000, isVegetarian: true },
  { id: 4, restaurantId: 2, name: 'Special Kitfo', priceSantim: 85000, isVegetarian: false },
  { id: 5, restaurantId: 3, name: 'Tibs Firfir', priceSantim: 52000, isVegetarian: false },
  { id: 6, restaurantId: 3, name: 'Misir Wat', priceSantim: 24000, isVegetarian: true },
  { id: 7, restaurantId: 1, name: 'Shekla Tibs', priceSantim: 78000, isVegetarian: false },
  { id: 8, restaurantId: 4, name: 'Gomen Besiga', priceSantim: 48000, isVegetarian: false },
  { id: 9, restaurantId: 4, name: 'Kik Alicha', priceSantim: 22000, isVegetarian: true },
  { id: 10, restaurantId: 2, name: 'Chechebsa', priceSantim: 18000, isVegetarian: true },
];
