import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { OrderDTO } from '../order/dto/createOrder.dto.js';

@Injectable()
export class WarehouseService {
  constructor(private readonly prismaService: PrismaService) {}

  async reserveStock(newOrder: OrderDTO) {
    return await this.prismaService.$transaction(async (tx) => {
      for (const item of newOrder.orderItems) {
        const result = await tx.product.updateMany({
          where: {
            id: item.productId,
            quantity: { gte: item.quantity },
          },
          data: {
            quantity: {
              decrement: item.quantity,
            },
          },
        });

        if (result.count === 0) {
          throw new BadRequestException(
            `Insufficient stock for product ${item.productId}`,
          );
        }
      }
    });
  }

  async unblockQtn(order: OrderDTO) {
    return await this.prismaService.$transaction(async (tx) => {
      for (const item of order.orderItems) {
        const result = await tx.product.updateMany({
          where: {
            id: item.productId,
          },
          data: {
            quantity: {
              increment: item.quantity,
            },
          },
        });
      }
    });
  }
}
