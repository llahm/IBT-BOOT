import { ErrorHandler } from "@nestjs/common/interfaces/index.js";
import { ErrorHttpStatusCode } from "@nestjs/common/utils/http-error-by-code.util.js";

export class RestaurantNotFoundError extends Error {
  constructor(id: number) {
    super(`Restaurant ${id} not found`);
    this.name = "RestaurantNotFoundError";
  }
}