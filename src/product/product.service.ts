import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProductDTO } from './dto/product.dto.js';

@Injectable()
export class ProductService {
  constructor(private readonly prismaService: PrismaService) {}

  async createProduct(product: ProductDTO) {
    return this.prismaService.product.create({
      data: {
        price: product.price,
        title: product.title,
        quantity: product.quantity,
        description: product.description,
        image: product.image,
      },
    });
  }
}
