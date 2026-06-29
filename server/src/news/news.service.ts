import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';

import { PrismaService } from '../prisma.service';

@Injectable()
export class NewsService {
  private readonly logger = new Logger(NewsService.name);

  constructor(private prisma: PrismaService) {}

  async create(createNewsDto: CreateNewsDto) {
    try {
      this.logger.log(`Creating news "${createNewsDto.title}"`);
      const news = await this.prisma.news.create({
        data: createNewsDto,
      });
      this.logger.log(`Created news ${news.id}`);
      return news;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(`Failed to create news: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to create news');
    }
  }

  async findAll() {
    try {
      this.logger.log('Fetching all news');
      return await this.prisma.news.findMany({
        orderBy: { created_at: 'desc' },
      });
    } catch (error) {
      this.logger.error(`Failed to fetch news: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to fetch news');
    }
  }

  async findOne(id: string) {
    try {
      this.logger.log(`Fetching news ${id}`);
      return await this.prisma.news.findUnique({
        where: { id },
      });
    } catch (error) {
      this.logger.error(
        `Failed to fetch news ${id}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to fetch news');
    }
  }

  async update(id: string, updateNewsDto: UpdateNewsDto) {
    try {
      this.logger.log(`Updating news ${id}`);
      const news = await this.prisma.news.update({
        where: { id },
        data: updateNewsDto,
      });
      this.logger.log(`Updated news ${id}`);
      return news;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to update news ${id}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to update news');
    }
  }

  async remove(id: string) {
    try {
      this.logger.log(`Removing news ${id}`);
      const news = await this.prisma.news.delete({
        where: { id },
      });
      this.logger.log(`Removed news ${id}`);
      return news;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to remove news ${id}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to remove news');
    }
  }
}
