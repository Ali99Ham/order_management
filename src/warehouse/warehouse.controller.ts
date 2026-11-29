import { Body, Controller, Post } from '@nestjs/common';
import { OrderDTO } from '../order/dto/createOrder.dto.js';
import { WarehouseService } from './warehouse.service.js';

@Controller('warehouse')
export class WarehouseController {
  constructor(private readonly warehouseService: WarehouseService) {}

  @Post('unblock')
  async unblockQtn(@Body() order: OrderDTO) {
    return this.warehouseService.unblockQtn(order);
  }
}
