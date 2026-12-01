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

import {
  CreateCommandGroupDto,
  InviteCommandMembersDto,
  SendCommandMessageDto,
  ToggleCommandReactionDto,
  UpdateCommandMessageDto,
} from './dto/command-chat.dto';
import { CommandChatService } from './command-chat.service';

@Controller('command_chat')
@UseGuards(JwtAuthGuard)
export class CommandChatController {
  constructor(
    private readonly commandChatService: CommandChatService,
    private readonly chatSse: ChatSseService,
  ) {}

  // ============================================
  // SSE ПОТОК КОМАНДНОЙ ГРУППЫ (С ПРОВЕРКОЙ УЧАСТИЯ)
  // ============================================
  @Get('stream/:groupId')
  async stream(
    @Param('groupId') groupId: string,
    @CurrentUser() user: UserJwtType,
    @Res() response: Response,
  ) {
    await this.commandChatService.ensureMember(groupId, user.id);

    response.setHeader('Content-Type', 'text/event-stream');
    response.setHeader('Cache-Control', 'no-cache');
    response.setHeader('Connection', 'keep-alive');
    response.flushHeaders();

    const clientId = `${user.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const room = this.commandChatService.roomKey(groupId);
    this.chatSse.addClient(room, clientId, response);

    response.write(`data: ${JSON.stringify({ type: 'connected', groupId })}\n\n`);

    response.on('close', () => {
      this.chatSse.removeClient(room, clientId);
      response.end();
    });
  }

  // ============================================
  // ГРУППЫ И ПРИГЛАШЕНИЯ (СТАТИЧЕСКИЕ РОУТЫ)
  // ============================================
  @Get('users/search')
  @HttpCode(HttpStatus.OK)
  async searchUsersForInvite(
    @CurrentUser() user: UserJwtType,
    @Query('q') query?: string,
    @Query('groupId') groupId?: string,
  ) {
    return this.commandChatService.searchUsersForInvite(
      user.id,
      query,
      groupId,
    );
  }

  @Get('groups')
  @HttpCode(HttpStatus.OK)
  async getMyGroups(@CurrentUser() user: UserJwtType) {
    return this.commandChatService.getMyGroups(user.id);
  }

  @Post('groups')
  @HttpCode(HttpStatus.CREATED)
  async createGroup(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateCommandGroupDto,
  ) {
    return this.commandChatService.createGroup(user.id, dto);
  }

  @Post('groups/:groupId/invite')
  @HttpCode(HttpStatus.OK)
  async inviteMembers(
    @Param('groupId') groupId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: InviteCommandMembersDto,
  ) {
    return this.commandChatService.inviteMembers(
      groupId,
      user.id,
      dto.userIds,
      dto.message,
    );
  }

  @Post('groups/:groupId/leave')
  @HttpCode(HttpStatus.OK)
  async leaveGroup(
    @Param('groupId') groupId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.commandChatService.leaveGroup(groupId, user.id);
  }

  @Delete('groups/:groupId/members/:memberUserId')
  @HttpCode(HttpStatus.OK)
  async removeMember(
    @Param('groupId') groupId: string,
    @Param('memberUserId') memberUserId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.commandChatService.removeMember(groupId, memberUserId, user.id);
  }

  @Delete('groups/:groupId')
  @HttpCode(HttpStatus.OK)
  async deleteGroup(
    @Param('groupId') groupId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.commandChatService.deleteGroup(groupId, user.id);
  }

  @Get('invitations')
  @HttpCode(HttpStatus.OK)
  async getPendingInvitations(@CurrentUser() user: UserJwtType) {
    return this.commandChatService.getPendingInvitations(user.id);
  }

  @Post('invitations/:invitationId/accept')
  @HttpCode(HttpStatus.OK)
  async acceptInvitation(
    @Param('invitationId') invitationId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.commandChatService.acceptInvitation(invitationId, user.id);
  }

  @Post('invitations/:invitationId/reject')
  @HttpCode(HttpStatus.OK)
  async rejectInvitation(
    @Param('invitationId') invitationId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.commandChatService.rejectInvitation(invitationId, user.id);
  }

  // ============================================
  // ОТПРАВКА, РЕДАКТИРОВАНИЕ И УДАЛЕНИЕ СООБЩЕНИЙ
  // ============================================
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
    @Body() dto: SendCommandMessageDto,
    @UploadedFiles()
    files?: {
      chatImage?: Express.Multer.File[];
      chatFile?: Express.Multer.File[];
    },
  ) {
    return this.commandChatService.sendMessage(
      dto.groupId,
      user.id,
      dto.text ?? null,
      files?.chatImage?.[0] ?? null,
      files?.chatFile?.[0] ?? null,
      dto.replyToId,
    );
  }

  @Patch('messages/:messageId')
  @HttpCode(HttpStatus.OK)
  async updateMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdateCommandMessageDto,
  ) {
    return this.commandChatService.updateMessage(messageId, user.id, dto.text);
  }

  @Delete('messages/:messageId')
  @HttpCode(HttpStatus.OK)
  async deleteMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.commandChatService.deleteMessage(
      messageId,
      user.id,
      user.role,
    );
  }

  @Post(':messageId/reactions')
  @HttpCode(HttpStatus.OK)
  async toggleReaction(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: ToggleCommandReactionDto,
  ) {
    return this.commandChatService.toggleReaction(
      messageId,
      user.id,
      dto.emoji,
    );
  }

  @Patch('pin/:messageId/to_pin')
  @HttpCode(HttpStatus.OK)
  async pinMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.commandChatService.pinMessage(messageId, user.id);
  }

  @Patch('pin/:messageId/un_pin')
  @HttpCode(HttpStatus.OK)
  async unpinMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.commandChatService.unpinMessage(messageId, user.id);
  }

  // ============================================
  // ДИНАМИЧЕСКИЕ РОУТЫ (В КОНЦЕ)
  // ============================================
  @Get(':groupId/pinned')
  @HttpCode(HttpStatus.OK)
  async getPinnedMessage(
    @Param('groupId') groupId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.commandChatService.getPinnedMessage(groupId, user.id);
  }

  @Get(':groupId/messages')
  @HttpCode(HttpStatus.OK)
  async chatHistory(
    @Param('groupId') groupId: string,
    @CurrentUser() user: UserJwtType,
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.commandChatService.chatHistory(
      groupId,
      user.id,
      limit ? parseInt(limit, 10) : 50,
      cursor,
    );
  }
}
