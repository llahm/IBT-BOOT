import { Inject, Injectable } from '@nestjs/common';
import type { Page } from '../common/page.js';
import { DISH_REPOSITORY } from './dishes.constants.js';
import type { DishRepository } from './dishes.repository.js';
import type { Dish } from './dishes.types.js';
import { DishNotFoundError } from './dish.errors.js';
import { FindDishesQuery } from './dto/find-dishes.query.js';

@Injectable()
export class DishesService {
  constructor(
    @Inject(DISH_REPOSITORY) private readonly repo: DishRepository,
  ) {}

  findAll(q: FindDishesQuery): Page<Dish> {
    let rows = this.repo.all();
    if (q.restaurantId !== undefined) {
      rows = rows.filter((d) => d.restaurantId === q.restaurantId);
    }
    return this.filterSortPage(rows, q);
  }

  findByRestaurant(restaurantId: number, q: FindDishesQuery): Page<Dish> {
    return this.filterSortPage(this.repo.byRestaurant(restaurantId), q);
  }

  findOne(id: number): Dish {
    const hit = this.repo.byId(id);
    if (!hit) throw new DishNotFoundError(id);
    return hit;
  }

  findOneForRestaurant(restaurantId: number, dishId: number): Dish {
    const hit = this.repo.byId(dishId);
    if (!hit || hit.restaurantId !== restaurantId) {
      throw new DishNotFoundError(dishId, restaurantId);
    }
    return hit;
  }

  private filterSortPage(source: Dish[], q: FindDishesQuery): Page<Dish> {
    let rows = source;

    // 1 - filter
    if (q.minPriceSantim !== undefined) {
      rows = rows.filter((d) => d.priceSantim >= q.minPriceSantim!);
    }
    if (q.maxPriceSantim !== undefined) {
      rows = rows.filter((d) => d.priceSantim <= q.maxPriceSantim!);
    }

    // 2 - sort (copy first so sort does not mutate store data)
    rows = [...rows].sort((a, b) =>
      q.sort === 'name'
        ? a.name.localeCompare(b.name)
        : a.priceSantim - b.priceSantim,
    );

    // 3 - page after filtering and sorting
    const total = rows.length;
    const items = rows.slice(q.offset, q.offset + q.limit);

    return { items, total, limit: q.limit, offset: q.offset };
  }
}
