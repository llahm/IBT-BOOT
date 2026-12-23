import { Test, TestingModule } from '@nestjs/testing';
import { DishesModule } from '../dishes/dishes.module.js';
import { OrdersModule } from '../orders/orders.module.js';
import { RESTAURANT_REPOSITORY } from './restaurants.constants.js';
import { InMemoryRestaurantRepository } from './restaurants.repository.js';
import { RestaurantsController } from './restaurants.controller.js';
import { RestaurantsService } from './restaurants.service.js';
import { FindRestaurantsQuery } from './dto/find-restaurants.query.js';

describe('RestaurantsController', () => {
  let controller: RestaurantsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [DishesModule, OrdersModule],
      controllers: [RestaurantsController],
      providers: [
        RestaurantsService,
        {
          provide: RESTAURANT_REPOSITORY,
          useClass: InMemoryRestaurantRepository,
        },
      ],
    }).compile();

    controller = module.get<RestaurantsController>(RestaurantsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return paged restaurants', () => {
    const page = controller.findAll(new FindRestaurantsQuery());
    expect(page.total).toBe(4);
  });
});
