import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { OrderExpirationProcessor } from './order-expiration.processor.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { WarehouseModule } from '../warehouse/warehouse.module.js';

@Module({
  imports: [
    PrismaModule,
    WarehouseModule,
    BullModule.registerQueue({
      name: 'order-expiration',
    }),
  ],
  providers: [OrderExpirationProcessor],
  exports: [BullModule],
})
export class OrderExpirationModule {}
