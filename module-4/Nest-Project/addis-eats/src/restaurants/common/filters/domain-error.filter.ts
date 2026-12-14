import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
} from "@nestjs/common";
import type { Response } from "express";
import { RestaurantNotFoundError } from "../../restaurant.errors.js";

@Catch(RestaurantNotFoundError)
export class DomainErrorFilter implements ExceptionFilter {
  catch(err: RestaurantNotFoundError, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    response.status(404).json({
      statusCode: 404,
      message: err.message,
    });
  }
}