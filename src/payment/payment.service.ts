import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';
import { OrderDTO } from '../order/dto/createOrder.dto.js';
import { OrderService } from '../order/order.service.js';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PaymentService {
  constructor(
    private readonly stripe: Stripe,
    private readonly orderService: OrderService,
    private readonly configService: ConfigService,
  ) {}

  async createSession(items: OrderDTO) {
    const order = await this.orderService.createOrder(items);
    const session = await this.stripe.checkout.sessions.create({
      metadata: {
        orderId: order.id,
      },
      line_items: order.orderItems.map((item) => ({
        price_data: {
          currency: 'eur',
          product_data: {
            name: item.productTitle,
          },
          unit_amount: item.price.mul(100).toNumber(),
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: this.configService.getOrThrow('SUCCESS_URL'),
      cancel_url: this.configService.getOrThrow('CANCEL_URL'),
    });
    await this.orderService.updateOrderSessionID(order.id, session.id);
    return session;
  }
}
