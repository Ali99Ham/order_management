import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { PrismaModule } from './prisma/prisma.module.js';
import { OrderModule } from './order/order.module.js';
import { UserModule } from './user/user.module.js';
import { WarehouseModule } from './warehouse/warehouse.module.js';
import { PaymentModule } from './payment/payment.module.js';
import { ProductModule } from './product/product.module.js';
import { BullModule } from '@nestjs/bullmq';
import { OrderExpirationModule } from './order-expiration/order-expiration.module.js';

@Module({
  imports: [
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        connection: {
          host: configService.getOrThrow('REDIS_HOST'),
          port: configService.getOrThrow('REDIS_PORT'),
        },
      }),
    }),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    LoggerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const isProduction = configService.get('NODE_ENV') === 'production';
        return {
          pinoHttp: {
            transport: isProduction
              ? undefined
              : {
                  target: 'pino-pretty',
                  options: {
                    singleLine: true,
                  },
                },
            level: isProduction ? 'info' : 'debug',
          },
        };
      },
      inject: [ConfigService],
    }),
    PrismaModule,
    OrderModule,
    UserModule,
    WarehouseModule,
    PaymentModule,
    ProductModule,
    OrderExpirationModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
