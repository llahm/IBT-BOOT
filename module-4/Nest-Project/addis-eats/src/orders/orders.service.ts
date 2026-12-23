import { Inject, Injectable } from '@nestjs/common';
import type { Page } from '../common/page.js';
import { ORDER_REPOSITORY } from './orders.constants.js';
import type { OrderRepository } from './orders.repository.js';
import type { Order, OrderStatus } from './orders.types.js';
import { OrderNotFoundError } from './order.errors.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { FindOrdersQuery } from './dto/find-orders.query.js';

@Injectable()
export class OrdersService {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly repo: OrderRepository,
  ) {}

  findAll(q: FindOrdersQuery): Page<Order> {
    return this.filterSortPage(this.repo.all(), q);
  }

  findPending(q: FindOrdersQuery): Page<Order> {
    const pendingQuery: FindOrdersQuery = Object.assign(new FindOrdersQuery(), q, {
      status: 'PENDING' as OrderStatus,
    });
    return this.filterSortPage(this.repo.all(), pendingQuery);
  }

  findByRestaurant(restaurantId: number, q: FindOrdersQuery): Page<Order> {
    return this.filterSortPage(this.repo.byRestaurant(restaurantId), q);
  }

  findOne(id: number): Order {
    const hit = this.repo.byId(id);
    if (!hit) throw new OrderNotFoundError(id);
    return hit;
  }

  create(dto: CreateOrderDto): Order {
    const id = Math.max(0, ...this.repo.all().map((o) => o.id)) + 1;
    return this.repo.save({
      id,
      customer: dto.customer,
      area: dto.area,
      status: 'PENDING',
      restaurantId: dto.restaurantId,
      totalSantim: dto.totalSantim,
    });
  }

  updateStatus(id: number, status: OrderStatus): Order {
    const order = this.findOne(id);
    const updated: Order = { ...order, status };
    return this.repo.save(updated);
  }

  cancel(id: number): void {
    const removed = this.repo.delete(id);
    if (!removed) throw new OrderNotFoundError(id);
  }

  private filterSortPage(source: Order[], q: FindOrdersQuery): Page<Order> {
    let rows = source;

    // 1 - filter
    if (q.status) {
      rows = rows.filter((o) => o.status === q.status);
    }
    if (q.area) {
      rows = rows.filter((o) => o.area === q.area);
    }

    // 2 - sort (copy first; direction comes pre-parsed from DTO)
    const { field, direction } = q.sort;
    const multiplier = direction === 'desc' ? -1 : 1;
    rows = [...rows].sort((a, b) => {
      const av = a[field];
      const bv = b[field];
      if (typeof av === 'number' && typeof bv === 'number') {
        return (av - bv) * multiplier;
      }
      return String(av).localeCompare(String(bv)) * multiplier;
    });

    // 3 - page after filtering and sorting
    const total = rows.length;
    const items = rows.slice(q.offset, q.offset + q.limit);

    return { items, total, limit: q.limit, offset: q.offset };
  }
}
