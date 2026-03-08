import { Module } from '@nestjs/common';
import { StageRulesService } from './stage-rules.service';
import { StageRulesController } from './stage-rules.controller';

@Module({
  controllers: [StageRulesController],
  providers: [StageRulesService],
})
export class StageRulesModule {}
