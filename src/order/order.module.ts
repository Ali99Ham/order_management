import { Body, Module, Post } from '@nestjs/common';
import { OrderController } from './order.controller.js';
import { OrderService } from './order.service.js';
import { OrderDTO } from './dto/createOrder.dto.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { WarehouseModule } from '../warehouse/warehouse.module.js';
import { OrderExpirationModule } from '../order-expiration/order-expiration.module.js';

@Module({
  controllers: [OrderController],
  providers: [OrderService],
  imports: [PrismaModule, WarehouseModule, OrderExpirationModule],
  exports: [OrderService],
})
export class OrderModule {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  async createOrder(@Body() newOrder: OrderDTO) {
    return await this.orderService.createOrder(newOrder);
  }
}
