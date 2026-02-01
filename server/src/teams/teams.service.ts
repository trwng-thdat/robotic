import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: { name: string; description?: string; event_id: string }) {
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
      throw new NotFoundException(`Team with ID: ${id} not found`);
    }

    return team;
  }

  async update(id: string, data: { name?: string; description?: string }) {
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
