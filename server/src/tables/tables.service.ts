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
    const htmlContent = createTableDto.html ?? '';
    this.validateHtml(htmlContent);

    const normalizedName = this.normalizeName(createTableDto.name);

    // Check uniqueness before creating
    await this.assertNameUnique(normalizedName);

    const data: Prisma.tablesCreateInput = {
      ...createTableDto,
      html: htmlContent,
      name: normalizedName,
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
          throw new BadRequestException(`Table ${normalizedName} already exists`);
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

  async findByName(name: string) {
    const normalizedName = this.normalizeName(name);
    const table = await this.prisma.tables.findUnique({
      where: { name: normalizedName },
    });

    if (!table) {
      throw new NotFoundException(`Table ${normalizedName} not found`);
    }

    return table;
  }

  async update(id: string, updateTableDto: UpdateTableDto) {
    if (updateTableDto.html !== undefined) {
      this.validateHtml(updateTableDto.html);
    }

    const data: Prisma.tablesUpdateInput = {};

    if (updateTableDto.html !== undefined) {
      data.html = updateTableDto.html;
    }

    if (updateTableDto.name) {
      const normalizedName = this.normalizeName(updateTableDto.name);
      // Check uniqueness, excluding the current record
      await this.assertNameUnique(normalizedName, id);
      data.name = normalizedName;
    }

    try {
      return await this.prisma.tables.update({
        where: { id },
        data,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new BadRequestException(`Table ${data.name} already exists`);
        }

        if (error.code === 'P2025') {
          throw new NotFoundException('Table not found');
        }
      }

      throw error;
    }
  }

  async uploadPdf(
    id: string,
    updateTableDto: UpdateTableDto,
    file: Express.Multer.File,
  ) {
    const table = await this.findOne(id);

    const htmlContent = updateTableDto.html ?? table.html;
    this.validateHtml(htmlContent);

    if (table.pdf_url) {
      throw new BadRequestException('Remove the existing PDF before uploading a new one');
    }

    const pdfUrl = await this.uploadService.uploadPdf(file);
    const data: Prisma.tablesUpdateInput = {
      html: htmlContent,
      pdf_url: pdfUrl,
    };

    if (updateTableDto.name) {
      const normalizedName = this.normalizeName(updateTableDto.name);
      // Check uniqueness, excluding the current record
      await this.assertNameUnique(normalizedName, id);
      data.name = normalizedName;
    }

    try {
      return await this.prisma.tables.update({
        where: { id },
        data,
      });
    } catch (error) {
      await this.uploadService.deleteFileByPublicUrl(pdfUrl);

      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new BadRequestException(`Table ${data.name} already exists`);
        }

        if (error.code === 'P2025') {
          throw new NotFoundException('Table not found');
        }
      }

      throw error;
    }
  }

  async removePdf(id: string) {
    const table = await this.findOne(id);

    await this.prisma.tables.update({
      where: { id },
      data: { pdf_url: null },
    });

    await this.uploadService.deleteFileByPublicUrl(table.pdf_url);

    return {
      ...table,
      pdf_url: null,
    };
  }

  remove(id: string) {
    return this.prisma.tables.delete({
      where: { id },
    });
  }

  /**
   * Checks that no other table already uses the given name.
   * Pass `excludeId` when updating so the record's own name is ignored.
   */
  private async assertNameUnique(name: string, excludeId?: string) {
    const existing = await this.prisma.tables.findFirst({
      where: {
        name,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
    });

    if (existing) {
      throw new BadRequestException(
        `Table ${name} already exists`,
      );
    }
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

  private validateHtml(html: any) {
    if (typeof html !== 'string') {
      throw new BadRequestException('html must be a string');
    }
  }
}
