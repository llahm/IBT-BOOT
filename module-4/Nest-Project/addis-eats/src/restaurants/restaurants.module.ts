import { Module } from '@nestjs/common';
import { DishesModule } from '../dishes/dishes.module.js';
import { OrdersModule } from '../orders/orders.module.js';
import { RestaurantsController } from './restaurants.controller.js';
import { RestaurantsService } from './restaurants.service.js';
import { InMemoryRestaurantRepository } from './restaurants.repository.js';
import { RESTAURANT_REPOSITORY } from './restaurants.constants.js';

@Module({
  imports: [DishesModule, OrdersModule],
  controllers: [RestaurantsController],
  providers: [
    RestaurantsService,
    {
      provide: RESTAURANT_REPOSITORY,
      useClass: InMemoryRestaurantRepository,
    },
  ],
})
export class RestaurantsModule {}
