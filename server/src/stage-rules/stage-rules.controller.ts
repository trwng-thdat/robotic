import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard';
import { StageRulesService } from './stage-rules.service';
import { CreateStageRuleDto } from './dto/create-stage-rule.dto';
import { UpdateStageRuleDto } from './dto/update-stage-rule.dto';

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
