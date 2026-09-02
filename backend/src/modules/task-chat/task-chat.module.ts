import { Module } from '@nestjs/common';
import { TaskChatService } from './task-chat.service';
import { TaskChatController } from './task-chat.controller';

@Module({
  controllers: [TaskChatController],
  providers: [TaskChatService],
})
export class TaskChatModule {}
