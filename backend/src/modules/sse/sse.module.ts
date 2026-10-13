import { Module } from '@nestjs/common';
import { ChatSseService } from './chat-sse.service';
import { TaskboardSseService } from './taskboard-see.service';

@Module({
  controllers: [],
  providers: [ChatSseService,TaskboardSseService],
 exports:[ChatSseService,TaskboardSseService]
})
export class SseModule {}
