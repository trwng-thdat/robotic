import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { EmailController } from './email.controller';
import { GoogleSheetModule } from 'src/google-sheet/google-sheet.module';

@Module({
  imports: [GoogleSheetModule],
  providers: [EmailService],
  exports: [EmailService],
  controllers: [EmailController],
})
export class EmailModule {}
