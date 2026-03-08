import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthenticationModule } from './authentication/authentication.module';

import { PrismaService } from './prisma.service';
import { PrismaModule } from './prisma.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { AuthMiddleware } from './common/middleware/auth.middleware';
import { TimelinesModule } from './timelines/timelines.module';
import { StageRulesModule } from './stage-rules/stage-rules.module';
import { UploadModule } from './upload/upload.module';
import { NewsModule } from './news/news.module';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads/',
    }),
    AuthenticationModule,
    PrismaModule,
    TimelinesModule,
    StageRulesModule,
    UploadModule,
    NewsModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
  exports: [PrismaService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('/test-protected');
  }
}
