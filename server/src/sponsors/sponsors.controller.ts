import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  MaxFileSizeValidator,
  Param,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '../common/guards/auth.guard';
import { SponsorsService } from './sponsors.service';
import { CreateSponsorDto } from './dto/create-sponsor.dto';

@Controller('sponsors')
export class SponsorsController {
  private readonly allowedMimeTypes = [
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
  ];

  private readonly maxFileSizeValidator = new MaxFileSizeValidator({
    maxSize: 50 * 1024 * 1024,
  });

  constructor(private readonly sponsorsService: SponsorsService) {}

  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('logo'))
  create(
    @UploadedFile() logo: Express.Multer.File,
    @Body() createSponsorDto: CreateSponsorDto,
  ) {
    if (!logo) {
      throw new BadRequestException('Logo image is required');
    }

    if (!this.maxFileSizeValidator.isValid(logo)) {
      throw new BadRequestException(
        `File "${logo.originalname}" exceeds the maximum size of 50MB`,
      );
    }

    if (!this.allowedMimeTypes.includes(logo.mimetype)) {
      throw new BadRequestException(
        `File type "${logo.mimetype}" is not allowed. Accepted: png, jpeg, jpg, webp`,
      );
    }

    return this.sponsorsService.create(createSponsorDto, logo);
  }

  @Get()
  findAll() {
    return this.sponsorsService.findAll();
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  remove(@Param('id') id: string) {
    return this.sponsorsService.remove(id);
  }
}
