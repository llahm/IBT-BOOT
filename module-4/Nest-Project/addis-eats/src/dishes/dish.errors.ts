export class DishNotFoundError extends Error {
  constructor(id: number, restaurantId?: number) {
    super(
      restaurantId === undefined
        ? `Dish ${id} not found`
        : `Dish ${id} not found for restaurant ${restaurantId}`,
    );
    this.name = 'DishNotFoundError';
  }
}
