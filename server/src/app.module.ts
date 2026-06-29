import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthenticationModule } from './authentication/authentication.module';

import { PrismaService } from './prisma.service';
import { PrismaModule } from './prisma.module';

import { AuthMiddleware } from './common/middleware/auth.middleware';
import { TimelinesModule } from './timelines/timelines.module';
import { TablesModule } from './tables/tables.module';
import { UploadModule } from './upload/upload.module';
import { NewsModule } from './news/news.module';
import { EmailModule } from './email/email.module';
import { ConfigModule } from '@nestjs/config';
import { GoogleSheetService } from './google-sheet/google-sheet.service';
import { GoogleSheetModule } from './google-sheet/google-sheet.module';
import { AlbumModule } from './album/album.module';
import { RegisterModule } from './register/register.module';
import { OrganizersModule } from './organizers/organizers.module';
import { SponsorsModule } from './sponsors/sponsors.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    GoogleSheetModule,
    EmailModule,
    AuthenticationModule,
    PrismaModule,
    TimelinesModule,
    TablesModule,
    UploadModule,
    AlbumModule,
    NewsModule,
    RegisterModule,
    GoogleSheetModule,
    OrganizersModule,
    SponsorsModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService, GoogleSheetService],
  exports: [PrismaService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('/test-protected');
  }
}
