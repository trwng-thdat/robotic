import {
  BadRequestException,
  Controller,
  Delete,
  Get,
  MaxFileSizeValidator,
  Param,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '../common/guards/auth.guard';
import { AlbumService } from './album.service';

@Controller('album')
export class AlbumController {
  private readonly allowedMimeTypes = [
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
  ];

  private readonly maxFileSizeValidator = new MaxFileSizeValidator({
    maxSize: 50 * 1024 * 1024,
  });

  constructor(private readonly albumService: AlbumService) {}

  @Post('upload')
  @UseGuards(AuthGuard)
  @UseInterceptors(FilesInterceptor('images'))
  async uploadImages(@UploadedFiles() files: Express.Multer.File[]) {
    if (!files?.length) {
      throw new BadRequestException('At least one image is required');
    }

    for (const file of files) {
      if (!this.maxFileSizeValidator.isValid(file)) {
        throw new BadRequestException(
          `File "${file.originalname}" exceeds the maximum size of 50MB`,
        );
      }

      if (!this.allowedMimeTypes.includes(file.mimetype)) {
        throw new BadRequestException(
          `File type "${file.mimetype}" is not allowed. Accepted: png, jpeg, jpg, webp`,
        );
      }
    }

    const photos = await this.albumService.uploadImages(files);

    return {
      message: 'Upload successful',
      photos,
    };
  }

  @Get()
  findAll() {
    return this.albumService.findAll();
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  remove(@Param('id') id: string) {
    return this.albumService.remove(id);
  }
}
