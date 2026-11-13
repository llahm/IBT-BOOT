import { Test, TestingModule } from '@nestjs/testing';
import { ORDER_REPOSITORY } from './orders.constants.js';
import { InMemoryOrderRepository } from './orders.repository.js';
import { OrdersService } from './orders.service.js';
import { FindOrdersQuery } from './dto/find-orders.query.js';
import { OrderNotFoundError } from './order.errors.js';

describe('OrdersService', () => {
  let service: OrdersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        { provide: ORDER_REPOSITORY, useClass: InMemoryOrderRepository },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
  });

  it('should return 14 seeded orders in a Page envelope', () => {
    const page = service.findAll(new FindOrdersQuery());
    expect(page.total).toBe(14);
    expect(page.items).toHaveLength(14);
  });

  it('should filter PENDING orders via findPending', () => {
    const page = service.findPending(new FindOrdersQuery());
    expect(page.total).toBeGreaterThan(0);
    expect(page.items.every((o) => o.status === 'PENDING')).toBe(true);
  });

  it('should sort descending using pre-parsed SortSpec', () => {
    const q = Object.assign(new FindOrdersQuery(), {
      sort: { field: 'totalSantim', direction: 'desc' as const },
    });
    const page = service.findAll(q);
    expect(page.items[0].totalSantim).toBeGreaterThanOrEqual(
      page.items[1].totalSantim,
    );
    expect(page.items[0].totalSantim).toBe(143000);
  });

  it('should create with incremented id, update status, and cancel orders', () => {
    const created = service.create({
      customer: 'Test Customer',
      area: 'Bole',
      restaurantId: 1,
      totalSantim: 42000,
    });
    expect(created.id).toBe(15);
    expect(created.status).toBe('PENDING');

    const updated = service.updateStatus(created.id, 'PREPARING');
    expect(updated.status).toBe('PREPARING');

    service.cancel(created.id);
    expect(() => service.findOne(created.id)).toThrow(OrderNotFoundError);
    expect(() => service.cancel(999)).toThrow(OrderNotFoundError);
  });
});
