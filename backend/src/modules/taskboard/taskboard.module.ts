import { Module } from '@nestjs/common';
import { TaskboardService } from './taskboard.service';
import { TaskboardController } from './taskboard.controller';
import { SseService } from '../sse/sse.service';
import { SseModule } from '../sse/sse.module';

@Module({
  controllers: [TaskboardController],
  providers: [TaskboardService],
  imports: [SseModule],
})
export class TaskboardModule {}
