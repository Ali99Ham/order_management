import { Type } from 'class-transformer';
import {
  IsString,
  IsPositive,
  IsInt,
  IsArray,
  ValidateNested,
} from 'class-validator';

export class OrderDTO {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDTO)
  orderItems: OrderItemDTO[];
}

class OrderItemDTO {
  @IsString()
  productId: string;

  @IsInt()
  @IsPositive()
  quantity: number;
}
