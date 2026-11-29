import { Body, Controller, Post } from '@nestjs/common';
import { ProductService } from './product.service.js';
import { ProductDTO } from './dto/product.dto.js';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async createProduct(@Body() product: ProductDTO) {
    return this.productService.createProduct(product);
  }
}
