import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { sponsor_tier } from '@prisma/client';
import { PrismaService } from '../prisma.service';
import { UploadService } from '../upload/upload.service';
import { CreateSponsorDto } from './dto/create-sponsor.dto';

@Injectable()
export class SponsorsService {
  private readonly logger = new Logger(SponsorsService.name);

  constructor(
    private prisma: PrismaService,
    private uploadService: UploadService,
  ) {}

  async create(createSponsorDto: CreateSponsorDto, logo: Express.Multer.File) {
    try {
      this.logger.log(
        `Creating sponsor "${createSponsorDto.name}" (tier=${createSponsorDto.tier ?? sponsor_tier.CO})`,
      );

      // 1. Upload logo lên bucket trước, lấy public URL
      const logo_url = await this.uploadService.uploadImage(logo);

      // 2. Tạo record với URL vừa nhận được
      const sponsor = await this.prisma.sponsors.create({
        data: {
          name: createSponsorDto.name,
          description: createSponsorDto.description,
          logo_url,
          tier: createSponsorDto.tier ?? sponsor_tier.CO,
          website_url: createSponsorDto.website_url,
          display_order: Number(createSponsorDto.display_order) || 0,
        },
      });

      this.logger.log(`Created sponsor ${sponsor.id}`);
      return sponsor;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to create sponsor: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to create sponsor');
    }
  }

  async findAll() {
    try {
      this.logger.log('Fetching all sponsors');
      return await this.prisma.sponsors.findMany({
        orderBy: [{ tier: 'asc' }, { display_order: 'asc' }],
      });
    } catch (error) {
      this.logger.error(
        `Failed to fetch sponsors: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to fetch sponsors');
    }
  }

  async remove(id: string) {
    try {
      this.logger.log(`Removing sponsor ${id}`);

      const sponsor = await this.prisma.sponsors.findUnique({
        where: { id },
      });

      if (!sponsor) {
        throw new NotFoundException('Sponsor not found');
      }

      // Xóa logo trên bucket trước, sau đó xóa record
      await this.uploadService.deleteFileByPublicUrl(sponsor.logo_url);

      const removed = await this.prisma.sponsors.delete({
        where: { id },
      });

      this.logger.log(`Removed sponsor ${id}`);
      return removed;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to remove sponsor ${id}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to remove sponsor');
    }
  }
}
