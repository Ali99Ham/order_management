import { Body, Controller, Param, Post } from '@nestjs/common';
import { OrderDTO } from '../order/dto/createOrder.dto.js';
import { WarehouseService } from './warehouse.service.js';

@Controller('warehouse')
export class WarehouseController {
  constructor(private readonly warehouseService: WarehouseService) {}

  @Post('unblock')
  async unblockQtn(@Param() orderId: string) {
    return this.warehouseService.unblockQtn(orderId);
  }
}
