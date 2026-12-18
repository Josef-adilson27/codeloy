import { Module } from '@nestjs/common';

import { SseModule } from '../sse/sse.module';
import { NotificationModule } from '../notifications/notification.module';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { TeamsController } from './team.controller';
import { TeamsService } from './team.service';

@Module({
  imports: [SseModule, NotificationModule],
  controllers: [TeamsController],
  providers: [TeamsService, CloudinaryService],
  exports: [TeamsService],
})
export class TeamsModule {}
