import { PartialType } from '@nestjs/mapped-types';
import { CreateStageRuleDto } from './create-stage-rule.dto';

export class UpdateStageRuleDto extends PartialType(CreateStageRuleDto) {}
