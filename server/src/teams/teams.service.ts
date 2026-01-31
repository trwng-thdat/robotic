import { Injectable, NotFoundException } from '@nestjs/common'; // 1. Nhớ import NotFoundException
import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.teamsCreateInput) {
    return this.prisma.teams.create({
      data,
    });
  }

  async findAll(eventId?: string) {
    return this.prisma.teams.findMany({
      where: eventId ? { event_id: eventId } : {},
      include: {
        participants: true,
      },
    });
  }

  async findOne(id: string) {
    const team = await this.prisma.teams.findUnique({
      where: { id },
      include: {
        participants: true,
      },
    });

    if (!team) {
      throw new NotFoundException(`Không tìm thấy Team có ID: ${id}`);
    }

    return team;
  }

  async update(id: string, data: Prisma.teamsUpdateInput) {
    await this.findOne(id);

    return this.prisma.teams.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    await this.findOne(id);

    return this.prisma.teams.delete({
      where: { id },
    });
  }
}
