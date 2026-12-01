import { Module } from '@nestjs/common';
import { CommandChatController } from './command-chat.controller';
import { CommandChatService } from './command-chat.service';
import { SseModule } from '../sse/sse.module';
import { NotificationModule } from '../notifications/notification.module';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Module({
  imports: [SseModule, NotificationModule],
  controllers: [CommandChatController],
  providers: [CommandChatService, CloudinaryService],
  exports: [CommandChatService],
})
export class CommandChatModule {}
