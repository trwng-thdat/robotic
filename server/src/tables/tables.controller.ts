import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '../common/guards/auth.guard';
import { CreateTableDto } from './dto/create-table.dto';
import { UpdateTableDto } from './dto/update-table.dto';
import { TablesService } from './tables.service';

@Controller('tables')
export class TablesController {
  constructor(private readonly tablesService: TablesService) {}

  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('pdf'))
  create(
    @Body() createTableDto: CreateTableDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 50 * 1024 * 1024 }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    this.validatePdf(file);

    return this.tablesService.create(createTableDto, file);
  }

  @Get()
  findAll() {
    return this.tablesService.findAll();
  }

  @Get('name/:name')
  findByName(@Param('name') name: string) {
    return this.tablesService.findByName(name);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tablesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  update(@Param('id') id: string, @Body() updateTableDto: UpdateTableDto) {
    return this.tablesService.update(id, updateTableDto);
  }

  @Post(':id/pdf')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('pdf'))
  uploadPdf(
    @Param('id') id: string,
    @Body() updateTableDto: UpdateTableDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 50 * 1024 * 1024 }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    this.validatePdf(file);

    return this.tablesService.uploadPdf(id, updateTableDto, file);
  }

  @Delete(':id/pdf')
  @UseGuards(AuthGuard)
  removePdf(@Param('id') id: string) {
    return this.tablesService.removePdf(id);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  remove(@Param('id') id: string) {
    return this.tablesService.remove(id);
  }

  private validatePdf(file: Express.Multer.File) {
    const isPdf =
      file.mimetype === 'application/pdf' ||
      file.originalname.toLowerCase().endsWith('.pdf');

    if (!isPdf) {
      throw new BadRequestException(
        `File type "${file.mimetype}" is not allowed. Accepted: pdf`,
      );
    }
  }
}
