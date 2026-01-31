import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: Prisma.eventsCreateInput) {
    return this.prisma.events.create({
      data,
    });
  }
  async findAll() {
    return this.prisma.events.findMany();
  }
  async update(id: string, data: Prisma.eventsUpdateInput) {
    return this.prisma.events.update({
      where: { id: id },
      data: data,
    });
  }
  async delete(id: string) {
    return this.prisma.events.delete({
      where: { id: id },
    });
  }
}
