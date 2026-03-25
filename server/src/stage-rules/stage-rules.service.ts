import { Injectable } from '@nestjs/common';
import { CreateStageRuleDto } from './dto/create-stage-rule.dto';
import { UpdateStageRuleDto } from './dto/update-stage-rule.dto';

import { PrismaService } from '../prisma.service';

@Injectable()
export class StageRulesService {
  constructor(private prisma: PrismaService) {}

  create(createStageRuleDto: CreateStageRuleDto) {
    return this.prisma.stage_rules.create({
      data: createStageRuleDto,
    });
  }

  findAll() {
    return this.prisma.stage_rules.findMany({
      orderBy: [{ stage: 'asc' }, { group: 'asc' }],
    });
  }

  findByStageAndGroup(stage: string, group: string) {
    return this.prisma.stage_rules.findFirst({
      where: { stage, group },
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

  remove(id: string) {
    return this.prisma.stage_rules.delete({
      where: { id },
    });
  }
}
