import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import type { Response } from 'express';
import { RestaurantNotFoundError } from '../../restaurant.errors.js';
import { DishNotFoundError } from '../../../dishes/dish.errors.js';
import { OrderNotFoundError } from '../../../orders/order.errors.js';

type NotFoundDomainError =
  | RestaurantNotFoundError
  | DishNotFoundError
  | OrderNotFoundError;

@Catch(RestaurantNotFoundError, DishNotFoundError, OrderNotFoundError)
export class DomainErrorFilter implements ExceptionFilter {
  catch(err: NotFoundDomainError, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    response.status(404).json({
      statusCode: 404,
      message: err.message,
      error: 'Not Found',
    });
  }
}
