import { Controller, Get, Header, Param, ParseIntPipe, Query } from '@nestjs/common';
import type { Page } from '../common/page.js';
import type { Dish } from './dishes.types.js';
import { DishesService } from './dishes.service.js';
import { FindDishesQuery } from './dto/find-dishes.query.js';

@Controller('dishes')
export class DishesController {
  constructor(private readonly dishes: DishesService) {}

  @Get()
  @Header('Cache-Control', 'public, max-age=60')
  findAll(@Query() query: FindDishesQuery): Page<Dish> {
    return this.dishes.findAll(query);
  }

  @Get(':id')
  @Header('Cache-Control', 'public, max-age=60')
  findOne(@Param('id', ParseIntPipe) id: number): Dish {
    return this.dishes.findOne(id);
  }
}
