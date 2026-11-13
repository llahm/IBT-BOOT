import { Transform, Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';
import { AREAS, type Area } from '../../restaurants/restaurants.types.js';
import { ORDER_STATUSES, type OrderStatus } from '../orders.types.js';
import {
  IsSortSpec,
  parseSortSpec,
  type SortSpec,
} from '../../common/query.js';

export const ORDER_SORT_FIELDS = [
  'id',
  'customer',
  'area',
  'status',
  'totalSantim',
] as const;

export type OrderSortField = (typeof ORDER_SORT_FIELDS)[number];

export class FindOrdersQuery {
  @IsOptional()
  @IsIn(ORDER_STATUSES)
  status?: OrderStatus;

  @IsOptional()
  @IsIn(AREAS)
  area?: Area;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit: number = 20;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  offset: number = 0;

  @IsOptional()
  @Transform(({ value }) => parseSortSpec<OrderSortField>(value))
  @IsSortSpec(ORDER_SORT_FIELDS)
  sort: SortSpec<OrderSortField> = { field: 'id', direction: 'asc' };
}
