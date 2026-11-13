import { Test, TestingModule } from '@nestjs/testing';
import { DISH_REPOSITORY } from './dishes.constants.js';
import { InMemoryDishRepository } from './dishes.repository.js';
import { DishesService } from './dishes.service.js';
import { FindDishesQuery } from './dto/find-dishes.query.js';
import { DishNotFoundError } from './dish.errors.js';

describe('DishesService', () => {
  let service: DishesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DishesService,
        { provide: DISH_REPOSITORY, useClass: InMemoryDishRepository },
      ],
    }).compile();

    service = module.get<DishesService>(DishesService);
  });

  it('should return a paged collection of all dishes', () => {
    const page = service.findAll(new FindDishesQuery());
    expect(page.total).toBe(10);
    expect(page.items).toHaveLength(10);
    expect(page.limit).toBe(20);
    expect(page.offset).toBe(0);
  });

  it('should filter dishes by priceSantim bounds (both and single)', () => {
    const both = Object.assign(new FindDishesQuery(), {
      minPriceSantim: 25000,
      maxPriceSantim: 65000,
    });
    const bothPage = service.findAll(both);
    expect(bothPage.items.length).toBeGreaterThan(0);
    expect(
      bothPage.items.every(
        (d) => d.priceSantim >= 25000 && d.priceSantim <= 65000,
      ),
    ).toBe(true);

    const lowerOnly = Object.assign(new FindDishesQuery(), {
      minPriceSantim: 60000,
    });
    expect(service.findAll(lowerOnly).items.every((d) => d.priceSantim >= 60000)).toBe(true);

    const upperOnly = Object.assign(new FindDishesQuery(), {
      maxPriceSantim: 25000,
    });
    expect(service.findAll(upperOnly).items.every((d) => d.priceSantim <= 25000)).toBe(true);
  });

  it('should keep restaurant path parameter authoritative in findByRestaurant', () => {
    const query = Object.assign(new FindDishesQuery(), { restaurantId: 2 });
    const page = service.findByRestaurant(1, query);
    expect(page.total).toBe(3);
    expect(page.items.every((d) => d.restaurantId === 1)).toBe(true);
  });

  it('should find dish 7 for restaurant 1 and throw for mismatched pair', () => {
    expect(service.findOneForRestaurant(1, 7).id).toBe(7);
    expect(() => service.findOneForRestaurant(1, 3)).toThrow(DishNotFoundError);
  });
});
