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
import { OrganizersService } from './organizers.service';
import { CreateOrganizerDto } from './dto/create-organizer.dto';

@Controller('organizers')
export class OrganizersController {
  private readonly allowedMimeTypes = [
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
  ];

  private readonly maxFileSizeValidator = new MaxFileSizeValidator({
    maxSize: 50 * 1024 * 1024,
  });

  constructor(private readonly organizersService: OrganizersService) {}

  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('logo'))
  create(
    @UploadedFile() logo: Express.Multer.File,
    @Body() createOrganizerDto: CreateOrganizerDto,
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

    return this.organizersService.create(createOrganizerDto, logo);
  }

  @Get()
  findAll() {
    return this.organizersService.findAll();
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  remove(@Param('id') id: string) {
    return this.organizersService.remove(id);
  }
}
