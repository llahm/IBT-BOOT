import { Module } from '@nestjs/common';
import { DishesService } from './dishes.service.js';
import { DishesController } from './dishes.controller.js';

@Module({
  providers: [DishesService],
  controllers: [DishesController]
})
export class DishesModule {}
