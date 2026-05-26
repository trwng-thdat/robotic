import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { UploadService } from '../upload/upload.service';

@Injectable()
export class AlbumService {
  constructor(
    private prisma: PrismaService,
    private uploadService: UploadService,
  ) {}

  async uploadImages(files: Express.Multer.File[]) {
    const urls = await Promise.all(
      files.map((file) => this.uploadService.uploadImage(file)),
    );

    return this.prisma.$transaction(
      urls.map((url) =>
        this.prisma.photos.create({
          data: { url },
        }),
      ),
    );
  }

  findAll() {
    return this.prisma.photos.findMany({
      orderBy: { id: 'desc' },
    });
  }

  async remove(id: string) {
    const photo = await this.prisma.photos.findUnique({
      where: { id },
    });

    if (!photo) {
      throw new NotFoundException('Photo not found');
    }

    return this.prisma.photos.delete({
      where: { id },
    });
  }
}
