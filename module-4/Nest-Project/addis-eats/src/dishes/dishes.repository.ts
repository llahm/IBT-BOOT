import { Injectable } from '@nestjs/common';
import type { Dish } from './dishes.types.js';
import { DISH_SEED } from './dishes.seed.js';

export interface DishRepository {
  all(): Dish[];
  byId(id: number): Dish | undefined;
  byRestaurant(restaurantId: number): Dish[];
  save(dish: Dish): Dish;
}

@Injectable()
export class InMemoryDishRepository implements DishRepository {
  private readonly rows = new Map<number, Dish>(
    DISH_SEED.map((d) => [d.id, d]),
  );

  all(): Dish[] {
    return [...this.rows.values()];
  }

  byId(id: number): Dish | undefined {
    return this.rows.get(id);
  }

  byRestaurant(restaurantId: number): Dish[] {
    return this.all().filter((d) => d.restaurantId === restaurantId);
  }

  save(dish: Dish): Dish {
    this.rows.set(dish.id, dish);
    return dish;
  }
}
