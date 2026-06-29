import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { CreateTimelineDto } from './dto/create-timeline.dto';
import { UpdateTimelineDto } from './dto/update-timeline.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class TimelinesService {
  private readonly logger = new Logger(TimelinesService.name);

  constructor(private prisma: PrismaService) {}

  async create(createTimelineDto: CreateTimelineDto) {
    try {
      this.logger.log(`Creating timeline "${createTimelineDto.title}"`);
      const timeline = await this.prisma.timelines.create({
        data: createTimelineDto,
      });
      this.logger.log(`Created timeline ${timeline.id}`);
      return timeline;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to create timeline: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to create timeline');
    }
  }

  async findAll() {
    try {
      this.logger.log('Fetching all timelines');
      return await this.prisma.timelines.findMany({
        orderBy: { created_at: 'asc' },
      });
    } catch (error) {
      this.logger.error(
        `Failed to fetch timelines: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to fetch timelines');
    }
  }

  async findOne(id: string) {
    try {
      this.logger.log(`Fetching timeline ${id}`);
      return await this.prisma.timelines.findUnique({
        where: { id },
      });
    } catch (error) {
      this.logger.error(
        `Failed to fetch timeline ${id}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to fetch timeline');
    }
  }

  async update(id: string, updateTimelineDto: UpdateTimelineDto) {
    try {
      this.logger.log(`Updating timeline ${id}`);
      const timeline = await this.prisma.timelines.update({
        where: { id },
        data: updateTimelineDto,
      });
      this.logger.log(`Updated timeline ${id}`);
      return timeline;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to update timeline ${id}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to update timeline');
    }
  }

  async remove(id: string) {
    try {
      this.logger.log(`Removing timeline ${id}`);
      const timeline = await this.prisma.timelines.delete({
        where: { id },
      });
      this.logger.log(`Removed timeline ${id}`);
      return timeline;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to remove timeline ${id}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to remove timeline');
    }
  }
}
