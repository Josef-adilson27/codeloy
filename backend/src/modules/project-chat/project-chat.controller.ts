import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Req,
  Res,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ProjectChatService } from './project-chat.service';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { SendMessageDto } from './dto/send-message.dto';
import { PrismaService } from '../prisma/prisma.service';
import { type Response } from 'express';
import { ChatSseService } from '../sse/chat-sse.service';
import {
  FileFieldsInterceptor,
  FileInterceptor,
} from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import {
  ALLOWED_FILE_MIME_TYPES,
  MAX_CHAT_FILE_SIZE,
} from '../cloudinary/chat-file.constants';

@Controller('project_chat')
@UseGuards(JwtAuthGuard)
export class ProjectChatController {
  constructor(
    private readonly chatService: ProjectChatService,
    private chatSse: ChatSseService,
  ) {}

  // SSE: поток сообщений
  @Get('stream/:projectId')
  async stream(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Res() response: Response,
  ) {
    response.setHeader('Content-Type', 'text/event-stream');
    response.setHeader('Cache-Control', 'no-cache');
    response.setHeader('Connection', 'keep-alive');
    response.flushHeaders();

    const clientId = `${user.id}-${Date.now()}`;
    this.chatSse.addClient(projectId, clientId, response);

    response.write(`data: ${JSON.stringify({ type: 'connected' })}\n\n`);

    response.on('close', () => {
      this.chatSse.removeClient(projectId, clientId);
      response.end();
    });
  }

  // Список проектов с чатами
  @Get('projects')
  @HttpCode(HttpStatus.OK)
  async getProjectsWithChats(@CurrentUser() user: UserJwtType) {
    return this.chatService.getProjectsWithChats(user.id);
  }

  @Post('send')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'chatImage', maxCount: 1 },
        { name: 'chatFile', maxCount: 1 },
      ],
      {
        storage: memoryStorage(),
        limits: { fileSize: MAX_CHAT_FILE_SIZE }, // общий верхний предел, точная проверка — в сервисе
        fileFilter: (req, uploadedFile, cb) => {
          const isImageField = uploadedFile.fieldname === 'image';
          const isFileField = uploadedFile.fieldname === 'chatFile';

          if (isImageField && !uploadedFile.mimetype.startsWith('image/')) {
            return cb(
              new BadRequestException('Only images are allowed in image field'),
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
    @Body() dto: SendMessageDto,
    @UploadedFiles()
    files: {
      chatImage: Express.Multer.File[] | null;
      chatFile: Express.Multer.File[] | null;
    },
  ) {
    return this.chatService.sendMessage(
      dto.projectId,
      user.id,
      dto.text,
      files.chatImage?.[0] ?? null,
      files.chatFile?.[0] ?? null,
      dto.replyToId,
    );
  }

  @Patch('messages/:messageId')
  @HttpCode(HttpStatus.OK)
  async updateMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: { text: string },
  ) {
    return this.chatService.updateMessage(messageId, user.id, dto.text);
  }

  @Post(':messageId/reactions')
  @HttpCode(HttpStatus.OK)
  async toggleReaction(
    @Param('messageId') messageId: string,
    @Body('emoji') emoji: string,
    @CurrentUser() user: UserJwtType,
  ) {
    await this.chatService.toggleReaction(messageId, user.id, emoji);
    return { success: true };
  }

  // Удалить сообщение (специфичный роут — /messages/)
  @Delete('messages/:messageId')
  @HttpCode(HttpStatus.OK)
  async deleteMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.chatService.deleteMessage(messageId, user.id, user.role);
  }

  // ============================================
  // 2. ДИНАМИЧЕСКИЕ РОУТЫ (В КОНЦЕ)
  // ============================================

  // История сообщений
  @Get(':projectId/messages')
  @HttpCode(HttpStatus.OK)
  async chatHistory(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.chatService.chatHistory(
      projectId,
      user.id,
      limit ? parseInt(limit) : 50,
      cursor,
    );
  }
}