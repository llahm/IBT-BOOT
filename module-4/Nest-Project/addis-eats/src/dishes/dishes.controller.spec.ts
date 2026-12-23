import { Test, TestingModule } from '@nestjs/testing';
import { DISH_REPOSITORY } from './dishes.constants.js';
import { InMemoryDishRepository } from './dishes.repository.js';
import { DishesController } from './dishes.controller.js';
import { DishesService } from './dishes.service.js';
import { FindDishesQuery } from './dto/find-dishes.query.js';

describe('DishesController', () => {
  let controller: DishesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DishesController],
      providers: [
        DishesService,
        { provide: DISH_REPOSITORY, useClass: InMemoryDishRepository },
      ],
    }).compile();

    controller = module.get<DishesController>(DishesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return paged dishes', () => {
    const result = controller.findAll(new FindDishesQuery());
    expect(result.total).toBe(10);
    expect(result.items).toHaveLength(10);
  });
});
