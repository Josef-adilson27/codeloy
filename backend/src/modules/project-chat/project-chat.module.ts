import { Module } from '@nestjs/common';
import { ProjectChatService } from './project-chat.service';
import { ProjectChatController } from './project-chat.controller';
import { ChatSseService } from '../sse/chat-sse.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Module({
  controllers: [ProjectChatController],
  providers: [ProjectChatService,ChatSseService,CloudinaryService],
})
export class ProjectChatModule {}
