import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ParticipantsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.participants.create({
      data,
    });
  }

  async findAll(eventId?: string) {
    return this.prisma.participants.findMany({
      where: eventId ? { event_id: eventId } : {},
      include: {
        events: true,
        teams: true,
      },
    });
  }

  async findOne(id: string) {
    const participant = await this.prisma.participants.findUnique({
      where: { id: id },
      include: {
        events: true,
        teams: true,
      },
    });

    if (!participant) {
      throw new NotFoundException(`Participant with ID: ${id} not found`);
    }

    return participant;
  }

  async update(id: string, data: any) {
    await this.findOne(id);
    return this.prisma.participants.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    await this.findOne(id);

    return this.prisma.participants.delete({
      where: { id },
    });
  }
}
