import { Module } from '@nestjs/common';
import { StageRulesService } from './stage-rules.service';
import { StageRulesController } from './stage-rules.controller';
import { UploadModule } from '../upload/upload.module';

@Module({
  imports: [UploadModule],
  controllers: [StageRulesController],
  providers: [StageRulesService],
})
export class StageRulesModule {}
