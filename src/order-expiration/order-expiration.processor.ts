import { OnWorkerEvent, Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { PrismaService } from '../prisma/prisma.service.js';
import { WarehouseService } from '../warehouse/warehouse.service.js';
import { ORDER_STATUS } from '../generated/prisma/enums.js';

@Processor('order-expiration')
export class OrderExpirationProcessor extends WorkerHost {
  constructor(
    private readonly prisma: PrismaService,
    private readonly warehouseService: WarehouseService,
  ) {
    super();
  }

  async process(job: Job<{ orderId: string }>) {
    const { orderId } = job.data;
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });
    if (!order) return;

    if (order.status != ORDER_STATUS.PENDING) return;

    await this.warehouseService.unblockQtn(orderId);

    await this.prisma.order.update({
      where: { id: orderId },
      data: { status: ORDER_STATUS.CANCELLED },
    });
  }

  @OnWorkerEvent('completed')
  onCompleted(job: Job) {
    console.log('Completed:', job.id);
  }

  @OnWorkerEvent('failed')
  onFailed(job: Job, error: Error) {
    console.log('Failed:', job.id, error.message);
  }

  @OnWorkerEvent('active')
  onActive(job: Job) {
    console.log('Active:', job.id);
  }
}
