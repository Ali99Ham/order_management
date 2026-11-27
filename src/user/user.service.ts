import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  async createUser() {
    return await this.prismaService.user.create({
      data: {
        email: 'ali.hamdan.ah99@gmail.com',
        name: 'Ali',
      },
    });
  }
}
