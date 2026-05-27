import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma.service';
import { UploadService } from '../upload/upload.service';
import { CreateTableDto } from './dto/create-table.dto';
import { UpdateTableDto } from './dto/update-table.dto';

@Injectable()
export class TablesService {
  constructor(
    private prisma: PrismaService,
    private uploadService: UploadService,
  ) {}

  async create(createTableDto: CreateTableDto, file?: Express.Multer.File) {
    this.validateHtml(createTableDto.html);

    const data: Prisma.tablesCreateInput = {
      ...createTableDto,
      name: this.normalizeName(createTableDto.name),
    };

    if (file) {
      data.pdf_url = await this.uploadService.uploadPdf(file);
    }

    try {
      return await this.prisma.tables.create({ data });
    } catch (error) {
      if (data.pdf_url) {
        await this.uploadService.deleteFileByPublicUrl(data.pdf_url);
      }

      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new BadRequestException('Table name already exists');
        }
      }

      throw error;
    }
  }

  findAll() {
    return this.prisma.tables.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const table = await this.prisma.tables.findUnique({
      where: { id },
    });

    if (!table) {
      throw new NotFoundException('Table not found');
    }

    return table;
  }

  async update(id: string, updateTableDto: UpdateTableDto) {
    if (updateTableDto.html !== undefined) {
      this.validateHtml(updateTableDto.html);
    }

    const data: Prisma.tablesUpdateInput = {
      ...updateTableDto,
    };

    if (updateTableDto.name) {
      data.name = this.normalizeName(updateTableDto.name);
    }

    try {
      return await this.prisma.tables.update({
        where: { id },
        data,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new BadRequestException('Table name already exists');
        }
      }

      throw error;
    }
  }

  remove(id: string) {
    return this.prisma.tables.delete({
      where: { id },
    });
  }

  private normalizeName(name: string) {
    if (typeof name !== 'string') {
      throw new BadRequestException('name must be one letter');
    }

    const normalizedName = name.trim().toUpperCase();

    if (!/^[A-Z]$/.test(normalizedName)) {
      throw new BadRequestException('name must be one letter');
    }

    return normalizedName;
  }

  private validateHtml(html: string) {
    if (typeof html !== 'string' || !html.trim()) {
      throw new BadRequestException('html is required');
    }
  }
}
