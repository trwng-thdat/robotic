import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ParticipantsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.participantsCreateInput) {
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
      throw new NotFoundException(
        `Không tìm thấy người tham gia với ID: ${id}`,
      );
    }

    return participant;
  }

  async update(id: string, data: Prisma.participantsUpdateInput) {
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
