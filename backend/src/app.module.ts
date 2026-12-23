import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from './modules/prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';

import { ControllerModule } from './modules/health/health.module';
import { UserModule } from './modules/user/user.module';
import { RedisModule } from './modules/redis/redis.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { CloudinaryModule } from './modules/cloudinary/cloudinary.module';
import { ProjectModule } from './modules/project/project.module';
import { NotificationModule } from './modules/notifications/notification.module';
import { AdminModule } from './modules/admin/admin.module';
import { MailModule } from './modules/mail/mail.module';
import { GithubModule } from './modules/github/github.module';
import configuration from '../configs/evironments/configuration';
import { validationSchema } from '../configs/validation.schema';
import { TaskChatModule } from './modules/task-chat/task-chat.module';
import { ProjectChatModule } from './modules/project-chat/project-chat.module';
import { VotesModule } from './modules/votes/votes.module';
import { SseModule } from './modules/sse/sse.module';
import { TaskboardModule } from './modules/taskboard/taskboard.module';
import { JoinRequestsModule } from './modules/join-requests/join-requests.module';
import { JoinInvitigsModule } from './modules/join-invitations/join-invitations.module';
import { PhotosModule } from './modules/photos/photos.module';
import { YouTubeVideoServiceModule } from './modules/youtube-video-service/youTubeVideo.module';

import { DirectChatModule } from './modules/direct-chat/direct-chat.module';
import { IdeasModule } from './modules/ideas/ideas.module';
import { ArticlesModule } from './modules/article/article.module';
import { CommandChatModule } from './modules/command-chat/command-chat.module';
import { TeamsModule } from './modules/team/team.module';
import { PersonalProjectsModule } from './modules/personal-project/personal-project.module';


const envFilePath = `.env.${process.env.NODE_ENV || 'development'}`;

@Module({
  imports: [
    import('@nestjs/bullmq').then(({ BullModule }) =>
      BullModule.forRoot({
        connection: {
          host: 'localhost',
          port: 6379,
        },
      }),
    ),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validationSchema,
      validationOptions: {
        abortEarly: false,
      },
      envFilePath: [envFilePath, '.env'],
      expandVariables: true,
      cache: true,
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 100,
        },
      ],
    }),
    PrismaModule,
    AuthModule,
    ControllerModule,
    UserModule,
    CloudinaryModule,
    ProjectModule,
    NotificationModule,
    AdminModule,
    MailModule,
    GithubModule,
    TaskChatModule,
    ProjectChatModule,
    VotesModule,
    SseModule,
    TaskboardModule,
    JoinRequestsModule,
    JoinInvitigsModule,
    PhotosModule,
    YouTubeVideoServiceModule,
    DirectChatModule,
    IdeasModule,
    ArticlesModule,
    CommandChatModule,
    TeamsModule,
    PersonalProjectsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
