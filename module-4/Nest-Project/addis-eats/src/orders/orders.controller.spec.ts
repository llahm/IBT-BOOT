import { Test, TestingModule } from '@nestjs/testing';
import { ORDER_REPOSITORY } from './orders.constants.js';
import { InMemoryOrderRepository } from './orders.repository.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';
import { FindOrdersQuery } from './dto/find-orders.query.js';

describe('OrdersController', () => {
  let controller: OrdersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [
        OrdersService,
        { provide: ORDER_REPOSITORY, useClass: InMemoryOrderRepository },
      ],
    }).compile();

    controller = module.get<OrdersController>(OrdersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return paged orders', () => {
    const result = controller.findAll(new FindOrdersQuery());
    expect(result.total).toBe(14);
    expect(result.items).toHaveLength(14);
  });
});
