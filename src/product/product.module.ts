import { Body, Module, Post } from '@nestjs/common';
import { ProductController } from './product.controller.js';
import { ProductService } from './product.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { ProductDTO } from './dto/product.dto.js';

@Module({
  imports: [PrismaModule],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}
