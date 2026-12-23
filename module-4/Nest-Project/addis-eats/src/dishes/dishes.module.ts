import { Module } from '@nestjs/common';
import { DISH_REPOSITORY } from './dishes.constants.js';
import { InMemoryDishRepository } from './dishes.repository.js';
import { DishesController } from './dishes.controller.js';
import { DishesService } from './dishes.service.js';

@Module({
  controllers: [DishesController],
  providers: [
    DishesService,
    {
      provide: DISH_REPOSITORY,
      useClass: InMemoryDishRepository,
    },
  ],
  exports: [DishesService],
})
export class DishesModule {}
