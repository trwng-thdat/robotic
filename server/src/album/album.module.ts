import { Module } from '@nestjs/common';
import { UploadModule } from '../upload/upload.module';
import { AlbumController } from './album.controller';
import { AlbumService } from './album.service';

@Module({
  imports: [UploadModule],
  controllers: [AlbumController],
  providers: [AlbumService],
})
export class AlbumModule {}
