import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateStageRuleDto } from './dto/create-stage-rule.dto';
import { UpdateStageRuleDto } from './dto/update-stage-rule.dto';

import { PrismaService } from '../prisma.service';
import { UploadService } from '../upload/upload.service';

@Injectable()
export class StageRulesService {
  constructor(
    private prisma: PrismaService,
    private uploadService: UploadService,
  ) {}

  create(createStageRuleDto: CreateStageRuleDto) {
    return this.prisma.stage_rules.create({
      data: createStageRuleDto,
    });
  }

  findAll() {
    return this.prisma.stage_rules.findMany({
      orderBy: { group: 'asc' },
    });
  }

  findOne(id: string) {
    return this.prisma.stage_rules.findUnique({
      where: { id },
    });
  }

  update(id: string, updateStageRuleDto: UpdateStageRuleDto) {
    return this.prisma.stage_rules.update({
      where: { id },
      data: updateStageRuleDto,
    });
  }

  async uploadPdf(group: string, file: Express.Multer.File) {
    this.validateGroup(group);

    const currentRule = await this.prisma.stage_rules.findFirst({
      where: { group },
      select: { pdf_url: true },
    });

    if (!currentRule) {
      throw new NotFoundException(`No stage rules found for group ${group}`);
    }

    const pdfUrl = await this.uploadService.uploadPdf(file);

    await this.prisma.stage_rules.updateMany({
      where: { group },
      data: { pdf_url: pdfUrl },
    });

    await this.uploadService.deleteFileByPublicUrl(currentRule.pdf_url);

    return {
      message: 'PDF uploaded successfully',
      group,
      pdf_url: pdfUrl,
    };
  }

  async removePdf(group: string) {
    this.validateGroup(group);

    const currentRule = await this.prisma.stage_rules.findFirst({
      where: { group },
      select: { pdf_url: true },
    });

    if (!currentRule) {
      throw new NotFoundException(`No stage rules found for group ${group}`);
    }

    await this.prisma.stage_rules.updateMany({
      where: { group },
      data: { pdf_url: null },
    });

    await this.uploadService.deleteFileByPublicUrl(currentRule.pdf_url);

    return {
      message: 'PDF removed successfully',
      group,
      pdf_url: null,
    };
  }

  remove(id: string) {
    return this.prisma.stage_rules.delete({
      where: { id },
    });
  }

  private validateGroup(group: string) {
    if (!['A', 'B', 'C'].includes(group)) {
      throw new BadRequestException('Group must be A, B, or C');
    }
  }
}
