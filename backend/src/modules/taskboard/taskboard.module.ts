import { Module } from '@nestjs/common';
import { TaskboardService } from './taskboard.service';
import { TaskboardController } from './taskboard.controller';
import { SseModule } from '../sse/sse.module';
import { NotificationModule } from '../notifications/notification.module';

@Module({
  controllers: [TaskboardController],
  providers: [TaskboardService],
  imports: [SseModule, NotificationModule],
})
export class TaskboardModule {}
