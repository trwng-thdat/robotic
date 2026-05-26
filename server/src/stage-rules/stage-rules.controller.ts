import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UploadedFile,
  UseInterceptors,
  ParseFilePipe,
  MaxFileSizeValidator,
  BadRequestException,
} from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard';
import { StageRulesService } from './stage-rules.service';
import { CreateStageRuleDto } from './dto/create-stage-rule.dto';
import { UpdateStageRuleDto } from './dto/update-stage-rule.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('stage-rules')
export class StageRulesController {
  constructor(private readonly stageRulesService: StageRulesService) {}

  @Post()
  @UseGuards(AuthGuard)
  create(@Body() createStageRuleDto: CreateStageRuleDto) {
    return this.stageRulesService.create(createStageRuleDto);
  }

  @Get()
  findAll() {
    return this.stageRulesService.findAll();
  }

  @Post('groups/:group/pdf')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('pdf'))
  uploadPdf(
    @Param('group') group: string,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 50 * 1024 * 1024 }), // 50MB
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    const isPdf =
      file.mimetype === 'application/pdf' ||
      file.originalname.toLowerCase().endsWith('.pdf');

    if (!isPdf) {
      throw new BadRequestException(
        `File type "${file.mimetype}" is not allowed. Accepted: pdf`,
      );
    }

    return this.stageRulesService.uploadPdf(group, file);
  }

  @Delete('groups/:group/pdf')
  @UseGuards(AuthGuard)
  removePdf(@Param('group') group: string) {
    return this.stageRulesService.removePdf(group);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.stageRulesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  update(
    @Param('id') id: string,
    @Body() updateStageRuleDto: UpdateStageRuleDto,
  ) {
    return this.stageRulesService.update(id, updateStageRuleDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  remove(@Param('id') id: string) {
    return this.stageRulesService.remove(id);
  }
}
