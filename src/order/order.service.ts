import { Injectable } from '@nestjs/common';
import { OrderDTO } from './dto/createOrder.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ORDER_STATUS } from '../generated/prisma/enums.js';
import { WarehouseService } from '../warehouse/warehouse.service.js';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class OrderService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly wareHouseService: WarehouseService,
    @InjectQueue('order-expiration') private readonly expirationQueue: Queue,
  ) {}

  async createOrder(newOrder: OrderDTO) {
    //1-  extract product ids
    const quantityByProductId = new Map<string, number>();
    newOrder.orderItems.forEach((item) => {
      quantityByProductId.set(item.productId, item.quantity);
    });
    const productIds = [...quantityByProductId.keys()];

    //2-  get products data
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, title: true, price: true },
    });

    ///3- check available quantity and reserve it
    await this.wareHouseService.reserveStock(newOrder);

    //4-  create the order
    const order = await this.prisma.order.create({
      data: {
        userId: 'd1c5c377-2d2c-4dc4-9972-3e4106a8fec3',
        status: ORDER_STATUS.PENDING,
        orderItems: {
          create: products.map((product) => ({
            productId: product.id,
            productTitle: product.title,
            price: product.price,
            quantity: quantityByProductId.get(product.id)!,
          })),
        },
      },
      select: {
        id: true,
        orderItems: true,
      },
    });
    await this.scheduleOrderExpiration(order.id);

    return order;
  }

  async updateOrderSessionID(orderId: string, paymentId: string) {
    return await this.prisma.order.update({
      where: { id: orderId },
      data: { paymentId: paymentId },
      select: { id: true },
    });
  }

  async scheduleOrderExpiration(orderId: string) {
    await this.expirationQueue.add(
      'expiry-order',
      { orderId },
      {
        delay: 1 * 60 * 1000,
        jobId: `expiry-${orderId}`,
        attempts: 4,
        backoff: {
          type: 'exponential',
          delay: 1000,
        },
      },
    );
  }
}
