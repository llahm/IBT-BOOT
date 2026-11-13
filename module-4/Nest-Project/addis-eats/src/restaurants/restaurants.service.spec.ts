import { Test, TestingModule } from '@nestjs/testing';
import { RESTAURANT_REPOSITORY } from './restaurants.constants.js';
import { InMemoryRestaurantRepository } from './restaurants.repository.js';
import { RestaurantsService } from './restaurants.service.js';
import { FindRestaurantsQuery } from './dto/find-restaurants.query.js';
import { RestaurantNotFoundError } from './restaurant.errors.js';

describe('RestaurantsService', () => {
  let service: RestaurantsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RestaurantsService,
        {
          provide: RESTAURANT_REPOSITORY,
          useClass: InMemoryRestaurantRepository,
        },
      ],
    }).compile();

    service = module.get<RestaurantsService>(RestaurantsService);
  });

  it('should return 4 seeded restaurants in a Page envelope', () => {
    const page = service.findAll(new FindRestaurantsQuery());
    expect(page.total).toBe(4);
    expect(page.items).toHaveLength(4);
  });

  it('should return only 3 open restaurants via findOpen', () => {
    const page = service.findOpen(new FindRestaurantsQuery());
    expect(page.total).toBe(3);
    expect(page.items.every((r) => r.isOpen)).toBe(true);
  });

  it('should assign next incremented id on create', () => {
    const created = service.create({ name: 'Sishu', area: 'Kazanchis' });
    expect(created.id).toBe(5);
    expect(created.isOpen).toBe(true);
    expect(service.findAll(new FindRestaurantsQuery()).total).toBe(5);
  });

  it('should throw RestaurantNotFoundError for missing id', () => {
    expect(() => service.findOne(99)).toThrow(RestaurantNotFoundError);
  });
});
