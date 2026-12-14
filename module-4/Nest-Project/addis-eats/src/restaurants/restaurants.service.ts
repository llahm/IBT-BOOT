import { Injectable, Inject } from '@nestjs/common';
import { RESTAURANT_REPOSITORY } from './restaurants.constants.js';
import type { Restaurant, Area } from './restaurants.types.js';
import type{ RestaurantRepository } from './restaurants.repository.js';
import { RestaurantNotFoundError } from './restaurant.errors.js';
import { createRestaurantDto } from './dto/create-restaurant.dto.js';

@Injectable()
export class RestaurantsService {
  constructor(@Inject(RESTAURANT_REPOSITORY)
              private readonly repo: RestaurantRepository) {}
 
  findAll(area?: Area): Restaurant[] {
    const rows = this.repo.all();
    return area ? rows.filter((r) => r.area === area) : rows;
  }
  findOne(id: number): Restaurant {
    const hit = this.repo.byId(id);
    if (!hit) throw new RestaurantNotFoundError(id);
    return hit;
  }

  create(dto: createRestaurantDto): Restaurant {
    const id = Math.max(0, ...this.repo.all().map(res => res.id));
    return this.repo.save({
      ...dto,
      id,
      isOpen: dto.isOpen ?? true,
    })
  }
}


