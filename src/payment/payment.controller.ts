import { Body, Controller, Post } from '@nestjs/common';
import { OrderDTO } from '../order/dto/createOrder.dto.js';
import { OrderService } from '../order/order.service.js';
import { PaymentService } from './payment.service.js';

@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('session')
  async createPaymentSession(@Body() items: OrderDTO) {
    const order = await this.paymentService.createSession(items);
  }
}
