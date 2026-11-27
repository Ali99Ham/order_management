import { Body, Module, Post } from '@nestjs/common';
import { OrderController } from './order.controller.js';
import { OrderService } from './order.service.js';
import { CreateOrderDTO } from './dto/createOrder.dto.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { WarehouseService } from '../warehouse/warehouse.service.js';
import { WarehouseModule } from '../warehouse/warehouse.module.js';

@Module({
  controllers: [OrderController],
  providers: [OrderService],
  imports: [PrismaModule, WarehouseModule],
})
export class OrderModule {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  async createOrder(@Body() newOrder: CreateOrderDTO) {
    return await this.orderService.createOrder(newOrder);
  }
}
