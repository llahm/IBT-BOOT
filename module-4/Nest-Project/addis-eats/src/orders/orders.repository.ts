import { Injectable } from '@nestjs/common';
import type { Order } from './orders.types.js';
import { ORDER_SEED } from './orders.seed.js';

export interface OrderRepository {
  all(): Order[];
  byId(id: number): Order | undefined;
  byRestaurant(restaurantId: number): Order[];
  save(order: Order): Order;
  delete(id: number): boolean;
}

@Injectable()
export class InMemoryOrderRepository implements OrderRepository {
  private readonly rows = new Map<number, Order>(
    ORDER_SEED.map((o) => [o.id, o]),
  );

  all(): Order[] {
    return [...this.rows.values()];
  }

  byId(id: number): Order | undefined {
    return this.rows.get(id);
  }

  byRestaurant(restaurantId: number): Order[] {
    return this.all().filter((o) => o.restaurantId === restaurantId);
  }

  save(order: Order): Order {
    this.rows.set(order.id, order);
    return order;
  }

  delete(id: number): boolean {
    return this.rows.delete(id);
  }
}
