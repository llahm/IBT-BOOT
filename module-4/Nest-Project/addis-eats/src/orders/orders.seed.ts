import type { Order } from './orders.types.js';

export const ORDER_SEED: Order[] = [
  { id: 1, customer: 'Abebe Bikila', area: 'Bole', status: 'PENDING', restaurantId: 1, totalSantim: 65000 },
  { id: 2, customer: 'Tigist Assefa', area: 'Bole', status: 'PREPARING', restaurantId: 1, totalSantim: 93000 },
  { id: 3, customer: 'Dawit Bekele', area: 'Kazanchis', status: 'OUT_FOR_DELIVERY', restaurantId: 3, totalSantim: 52000 },
  { id: 4, customer: 'Selamawit Girma', area: 'Piassa', status: 'DELIVERED', restaurantId: 4, totalSantim: 48000 },
  { id: 5, customer: 'Yonas Tadesse', area: 'Megenagna', status: 'CANCELLED', restaurantId: 2, totalSantim: 35000 },
  { id: 6, customer: 'Hanna Mengistu', area: 'Bole', status: 'PENDING', restaurantId: 2, totalSantim: 103000 },
  { id: 7, customer: 'Samuel Alemu', area: 'Kazanchis', status: 'PREPARING', restaurantId: 3, totalSantim: 76000 },
  { id: 8, customer: 'Rahel Tesfaye', area: 'Piassa', status: 'PENDING', restaurantId: 4, totalSantim: 22000 },
  { id: 9, customer: 'Bereket Hailu', area: 'Megenagna', status: 'DELIVERED', restaurantId: 1, totalSantim: 78000 },
  { id: 10, customer: 'Meron Solomon', area: 'Bole', status: 'OUT_FOR_DELIVERY', restaurantId: 2, totalSantim: 85000 },
  { id: 11, customer: 'Nahom Fikru', area: 'Kazanchis', status: 'PENDING', restaurantId: 3, totalSantim: 24000 },
  { id: 12, customer: 'Bethelhem Desta', area: 'Piassa', status: 'PREPARING', restaurantId: 4, totalSantim: 70000 },
  { id: 13, customer: 'Elias Kebede', area: 'Megenagna', status: 'DELIVERED', restaurantId: 1, totalSantim: 143000 },
  { id: 14, customer: 'Liya Worku', area: 'Bole', status: 'CANCELLED', restaurantId: 2, totalSantim: 18000 },
];
