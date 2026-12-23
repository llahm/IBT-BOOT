import { Inject, Injectable } from '@nestjs/common';
import type { Page } from '../common/page.js';
import { RESTAURANT_REPOSITORY } from './restaurants.constants.js';
import type { Restaurant } from './restaurants.types.js';
import type { RestaurantRepository } from './restaurants.repository.js';
import { RestaurantNotFoundError } from './restaurant.errors.js';
import { CreateRestaurantDto } from './dto/create-restaurant.dto.js';
import { FindRestaurantsQuery } from './dto/find-restaurants.query.js';

@Injectable()
export class RestaurantsService {
  constructor(
    @Inject(RESTAURANT_REPOSITORY)
    private readonly repo: RestaurantRepository,
  ) {}

  findAll(q: FindRestaurantsQuery): Page<Restaurant> {
    return this.filterSortPage(this.repo.all(), q);
  }

  findOpen(q: FindRestaurantsQuery): Page<Restaurant> {
    const openQuery: FindRestaurantsQuery = Object.assign(
      new FindRestaurantsQuery(),
      q,
      { isOpen: true },
    );
    return this.filterSortPage(this.repo.all(), openQuery);
  }

  findOne(id: number): Restaurant {
    const hit = this.repo.byId(id);
    if (!hit) throw new RestaurantNotFoundError(id);
    return hit;
  }

  create(dto: CreateRestaurantDto): Restaurant {
    const id = Math.max(0, ...this.repo.all().map((res) => res.id)) + 1;
    return this.repo.save({
      id,
      name: dto.name,
      area: dto.area,
      isOpen: dto.isOpen ?? true,
    });
  }

  private filterSortPage(
    source: Restaurant[],
    q: FindRestaurantsQuery,
  ): Page<Restaurant> {
    let rows = source;

    // 1 - filter
    if (q.area) {
      rows = rows.filter((r) => r.area === q.area);
    }
    if (q.isOpen !== undefined) {
      rows = rows.filter((r) => r.isOpen === q.isOpen);
    }

    // 2 - sort (copy first so sort does not mutate store data)
    rows = [...rows].sort((a, b) => a[q.sort].localeCompare(b[q.sort]));

    // 3 - page after filtering and sorting
    const total = rows.length;
    const items = rows.slice(q.offset, q.offset + q.limit);

    return { items, total, limit: q.limit, offset: q.offset };
  }
}
