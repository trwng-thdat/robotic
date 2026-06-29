import {
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { UploadService } from '../upload/upload.service';

@Injectable()
export class AlbumService {
  private readonly logger = new Logger(AlbumService.name);

  constructor(
    private prisma: PrismaService,
    private uploadService: UploadService,
  ) {}

  async uploadImages(files: Express.Multer.File[]) {
    try {
      this.logger.log(`Uploading ${files.length} album image(s)`);

      const urls = await Promise.all(
        files.map((file) => this.uploadService.uploadImage(file)),
      );

      const photos = await this.prisma.$transaction(
        urls.map((url) =>
          this.prisma.photos.create({
            data: { url },
          }),
        ),
      );

      this.logger.log(`Uploaded ${photos.length} album image(s)`);
      return photos;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to upload album images: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to upload album images');
    }
  }

  async findAll() {
    try {
      this.logger.log('Fetching all album photos');
      return await this.prisma.photos.findMany({
        orderBy: { id: 'desc' },
      });
    } catch (error) {
      this.logger.error(
        `Failed to fetch album photos: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to fetch album photos');
    }
  }

  async remove(id: string) {
    try {
      this.logger.log(`Removing album photo ${id}`);

      const photo = await this.prisma.photos.findUnique({
        where: { id },
      });

      if (!photo) {
        throw new NotFoundException('Photo not found');
      }

      const removed = await this.prisma.photos.delete({
        where: { id },
      });

      this.logger.log(`Removed album photo ${id}`);
      return removed;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to remove album photo ${id}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to remove album photo');
    }
  }
}
