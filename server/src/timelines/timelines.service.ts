import { Injectable } from '@nestjs/common';
import { CreateTimelineDto } from './dto/create-timeline.dto';
import { UpdateTimelineDto } from './dto/update-timeline.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TimelinesService {
  constructor(private prisma: PrismaService) {}

  create(createTimelineDto: CreateTimelineDto) {
    return this.prisma.timelines.create({
      data: createTimelineDto,
    });
  }

  findAll() {
    return this.prisma.timelines.findMany({
      orderBy: { created_at: 'asc' },
    });
  }

  findOne(id: string) {
    return this.prisma.timelines.findUnique({
      where: { id },
    });
  }

  update(id: string, updateTimelineDto: UpdateTimelineDto) {
    return this.prisma.timelines.update({
      where: { id },
      data: updateTimelineDto,
    });
  }

  remove(id: string) {
    return this.prisma.timelines.delete({
      where: { id },
    });
  }
}
