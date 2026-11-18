import { Module } from '@nestjs/common';
import { DirectChatService } from './direct-chat.service';
import { DirectChatController } from './direct-chat.controller';
import { SseModule } from '../sse/sse.module';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Module({
  imports: [SseModule],
  controllers: [DirectChatController],
  providers: [DirectChatService, CloudinaryService],
  exports: [DirectChatService],
})
export class DirectChatModule {}
