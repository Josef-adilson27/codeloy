import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Res,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { type Response } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { ChatSseService } from '../sse/chat-sse.service';
import {
  ALLOWED_FILE_MIME_TYPES,
  MAX_CHAT_FILE_SIZE,
} from '../cloudinary/chat-file.constants';
import { DirectChatService } from './direct-chat.service';
import { SendDirectMessageDto } from './dto/send-direct-message.dto';

@Controller('direct_chat')
@UseGuards(JwtAuthGuard)
export class DirectChatController {
  constructor(
    private readonly directChatService: DirectChatService,
    private readonly chatSse: ChatSseService,
  ) {}

  // ============================================
  // SSE: ЛИЧНЫЙ ПОТОК СООБЩЕНИЙ УЧАСТНИКА
  // ============================================
  @Get('stream')
  async stream(
    @CurrentUser() user: UserJwtType,
    @Res() response: Response,
  ) {
    response.setHeader('Content-Type', 'text/event-stream');
    response.setHeader('Cache-Control', 'no-cache');
    response.setHeader('Connection', 'keep-alive');
    response.flushHeaders();

    const clientId = `${user.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    this.chatSse.addUserClient(user.id, clientId, response);

    response.write(
      `data: ${JSON.stringify({ type: 'connected', userId: user.id })}\n\n`,
    );

    response.on('close', () => {
      this.chatSse.removeUserClient(user.id, clientId);
      response.end();
    });
  }

  // Список личных диалогов текущего пользователя
  @Get('conversations')
  @HttpCode(HttpStatus.OK)
  async getConversations(@CurrentUser() user: UserJwtType) {
    return this.directChatService.getConversations(user.id);
  }

  // Количество непрочитанных личных сообщений
  @Get('unread_count')
  @HttpCode(HttpStatus.OK)
  async getUnreadCount(@CurrentUser() user: UserJwtType) {
    return this.directChatService.getUnreadCount(user.id);
  }

  // Отправка личного сообщения (текст / изображение / файл)
  @Post('send')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'chatImage', maxCount: 1 },
        { name: 'chatFile', maxCount: 1 },
      ],
      {
        storage: memoryStorage(),
        limits: { fileSize: MAX_CHAT_FILE_SIZE },
        fileFilter: (req, uploadedFile, cb) => {
          const isImageField = uploadedFile.fieldname === 'chatImage';
          const isFileField = uploadedFile.fieldname === 'chatFile';

          if (isImageField && !uploadedFile.mimetype.startsWith('image/')) {
            return cb(
              new BadRequestException(
                'В поле chatImage разрешены только изображения',
              ),
              false,
            );
          }

          if (
            isFileField &&
            !ALLOWED_FILE_MIME_TYPES.includes(uploadedFile.mimetype)
          ) {
            return cb(
              new BadRequestException(
                'Разрешены только PDF, DOCX, XLSX, TXT и ZIP файлы',
              ),
              false,
            );
          }

          cb(null, true);
        },
      },
    ),
  )
  async sendMessage(
    @CurrentUser() user: UserJwtType,
    @Body() dto: SendDirectMessageDto,
    @UploadedFiles()
    files?: {
      chatImage?: Express.Multer.File[];
      chatFile?: Express.Multer.File[];
    },
  ) {
    return this.directChatService.sendMessage(
      user.id,
      dto.receiverId,
      dto.text ?? null,
      files?.chatImage?.[0] ?? null,
      files?.chatFile?.[0] ?? null,
      dto.projectId,
      dto.replyToId,
    );
  }

  // Отметить входящие сообщения от собеседника как прочитанные
  @Patch(':peerId/read')
  @HttpCode(HttpStatus.OK)
  async markAsRead(
    @Param('peerId') peerId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.directChatService.markAsRead(user.id, peerId);
  }

  // Редактировать личное сообщение
  @Patch('messages/:messageId')
  @HttpCode(HttpStatus.OK)
  async updateMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
    @Body('text') text: string,
  ) {
    return this.directChatService.updateMessage(messageId, user.id, text);
  }

  // Удалить личное сообщение
  @Delete('messages/:messageId')
  @HttpCode(HttpStatus.OK)
  async deleteMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.directChatService.deleteMessage(
      messageId,
      user.id,
      user.role,
    );
  }

  // ============================================
  // ДИНАМИЧЕСКИЕ РОУТЫ (В КОНЦЕ)
  // ============================================
  @Get(':peerId/messages')
  @HttpCode(HttpStatus.OK)
  async chatHistory(
    @Param('peerId') peerId: string,
    @CurrentUser() user: UserJwtType,
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.directChatService.chatHistory(
      user.id,
      peerId,
      limit ? parseInt(limit, 10) : 50,
      cursor,
    );
  }
}