import {
  Body,
  Controller,
  Get,
  Header,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import type { Page } from '../common/page.js';
import type { Dish } from '../dishes/dishes.types.js';
import { DishesService } from '../dishes/dishes.service.js';
import { FindDishesQuery } from '../dishes/dto/find-dishes.query.js';
import type { Order } from '../orders/orders.types.js';
import { OrdersService } from '../orders/orders.service.js';
import { FindOrdersQuery } from '../orders/dto/find-orders.query.js';
import type { Restaurant } from './restaurants.types.js';
import { RestaurantsService } from './restaurants.service.js';
import { CreateRestaurantDto } from './dto/create-restaurant.dto.js';
import { FindRestaurantsQuery } from './dto/find-restaurants.query.js';

@Controller('restaurants')
export class RestaurantsController {
  constructor(
    private readonly restaurants: RestaurantsService,
    private readonly dishes: DishesService,
    private readonly orders: OrdersService,
  ) {}

  @Get()
  @Header('Cache-Control', 'public, max-age=60')
  findAll(@Query() query: FindRestaurantsQuery): Page<Restaurant> {
    return this.restaurants.findAll(query);
  }

  @Get('open')
  @Header('Cache-Control', 'public, max-age=60')
  findOpen(@Query() query: FindRestaurantsQuery): Page<Restaurant> {
    return this.restaurants.findOpen(query);
  }

  @Get(':id')
  @Header('Cache-Control', 'public, max-age=60')
  findOne(@Param('id', ParseIntPipe) id: number): Restaurant {
    return this.restaurants.findOne(id);
  }

  @Get(':id/dishes')
  @Header('Cache-Control', 'public, max-age=60')
  findDishes(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: FindDishesQuery,
  ): Page<Dish> {
    this.restaurants.findOne(id);
    return this.dishes.findByRestaurant(id, query);
  }

  @Get(':id/dishes/:dishId')
  @Header('Cache-Control', 'public, max-age=60')
  findDish(
    @Param('id', ParseIntPipe) id: number,
    @Param('dishId', ParseIntPipe) dishId: number,
  ): Dish {
    this.restaurants.findOne(id);
    return this.dishes.findOneForRestaurant(id, dishId);
  }

  @Get(':id/orders')
  @Header('Cache-Control', 'no-store')
  findOrders(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: FindOrdersQuery,
  ): Page<Order> {
    this.restaurants.findOne(id);
    return this.orders.findByRestaurant(id, query);
  }

  @Post()
  @Header('Cache-Control', 'no-store')
  create(@Body() dto: CreateRestaurantDto): Restaurant {
    return this.restaurants.create(dto);
  }
}
