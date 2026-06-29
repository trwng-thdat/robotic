import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { UploadService } from '../upload/upload.service';
import { CreateOrganizerDto } from './dto/create-organizer.dto';

@Injectable()
export class OrganizersService {
  private readonly logger = new Logger(OrganizersService.name);

  constructor(
    private prisma: PrismaService,
    private uploadService: UploadService,
  ) {}

  async create(createOrganizerDto: CreateOrganizerDto, logo: Express.Multer.File) {
    try {
      this.logger.log(`Creating organizer "${createOrganizerDto.name}"`);

      // 1. Upload logo lên bucket trước, lấy public URL
      const logo_url = await this.uploadService.uploadImage(logo);

      // 2. Tạo record với URL vừa nhận được
      const organizer = await this.prisma.organizers.create({
        data: {
          name: createOrganizerDto.name,
          description: createOrganizerDto.description,
          logo_url,
          display_order: Number(createOrganizerDto.display_order) || 0,
        },
      });

      this.logger.log(`Created organizer ${organizer.id}`);
      return organizer;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to create organizer: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to create organizer');
    }
  }

  async findAll() {
    try {
      this.logger.log('Fetching all organizers');
      return await this.prisma.organizers.findMany({
        orderBy: { display_order: 'asc' },
      });
    } catch (error) {
      this.logger.error(
        `Failed to fetch organizers: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to fetch organizers');
    }
  }

  async remove(id: string) {
    try {
      this.logger.log(`Removing organizer ${id}`);

      const organizer = await this.prisma.organizers.findUnique({
        where: { id },
      });

      if (!organizer) {
        throw new NotFoundException('Organizer not found');
      }

      // Xóa logo trên bucket trước, sau đó xóa record
      await this.uploadService.deleteFileByPublicUrl(organizer.logo_url);

      const removed = await this.prisma.organizers.delete({
        where: { id },
      });

      this.logger.log(`Removed organizer ${id}`);
      return removed;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to remove organizer ${id}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to remove organizer');
    }
  }
}
