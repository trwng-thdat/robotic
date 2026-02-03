import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthenticationModule } from './authentication/authentication.module';
import { EventsModule } from './events/events.module';
import { TeamsModule } from './teams/teams.module';
import { ParticipantsModule } from './participants/participants.module';
import { SettingsModule } from './settings/settings.module';
import { PrismaService } from './prisma.service';
import { PrismaModule } from './prisma.module';
import { AuthMiddleware } from './common/middleware/auth.middleware';

@Module({
  imports: [
    AuthenticationModule,
    PrismaModule,
    EventsModule,
    TeamsModule,
    ParticipantsModule,
    SettingsModule,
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
