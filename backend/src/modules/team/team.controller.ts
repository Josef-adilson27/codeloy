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
  CreateTeamDto,
  InviteTeamMembersDto,
  SendTeamMessageDto,
  TeamActionReasonDto,
  ToggleTeamReactionDto,
  UpdateTeamDto,
  UpdateTeamMessageDto,
} from './dto/teams.dto';
import { TeamsService } from './team.service';


@Controller('teams')
@UseGuards(JwtAuthGuard)
export class TeamsController {
  constructor(
    private readonly teamsService: TeamsService,
    private readonly chatSse: ChatSseService,
  ) {}

  // ============================================
  // SSE ПОТОК ЧАТА КОМАНДЫ
  // ============================================
  @Get('stream/:teamId')
  async stream(
    @Param('teamId') teamId: string,
    @CurrentUser() user: UserJwtType,
    @Res() response: Response,
  ) {
    await this.teamsService.ensureMember(teamId, user.id);

    response.setHeader('Content-Type', 'text/event-stream');
    response.setHeader('Cache-Control', 'no-cache');
    response.setHeader('Connection', 'keep-alive');
    response.flushHeaders();

    const clientId = `${user.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const room = this.teamsService.roomKey(teamId);
    this.chatSse.addClient(room, clientId, response);

    response.write(`data: ${JSON.stringify({ type: 'connected', teamId })}\n\n`);

    response.on('close', () => {
      this.chatSse.removeClient(room, clientId);
      response.end();
    });
  }

  // ============================================
  // ПОИСК ПОЛЬЗОВАТЕЛЕЙ И ВХОДЯЩИЕ ПРИГЛАШЕНИЯ
  // ============================================
  @Get('users/search')
  @HttpCode(HttpStatus.OK)
  async searchUsersForInvite(
    @CurrentUser() user: UserJwtType,
    @Query('q') query?: string,
    @Query('teamId') teamId?: string,
  ) {
    return this.teamsService.searchUsersForInvite(user.id, query, teamId);
  }

  @Get('invitations/my')
  @HttpCode(HttpStatus.OK)
  async getMyPendingInvitations(@CurrentUser() user: UserJwtType) {
    return this.teamsService.getPendingInvitations(user.id);
  }

  @Post('invitations/:invitationId/accept')
  @HttpCode(HttpStatus.OK)
  async acceptInvitation(
    @Param('invitationId') invitationId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.teamsService.acceptInvitation(invitationId, user.id);
  }

  @Post('invitations/:invitationId/reject')
  @HttpCode(HttpStatus.OK)
  async rejectInvitation(
    @Param('invitationId') invitationId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.teamsService.rejectInvitation(invitationId, user.id);
  }

  // ============================================
  // СООБЩЕНИЯ ЧАТА КОМАНДЫ (СТАТИЧЕСКИЕ РОУТЫ)
  // ============================================
  @Post('messages')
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
    @Body() dto: SendTeamMessageDto,
    @UploadedFiles()
    files?: {
      chatImage?: Express.Multer.File[];
      chatFile?: Express.Multer.File[];
    },
  ) {
    return this.teamsService.sendMessage(
      dto.teamId,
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
    @Body() dto: UpdateTeamMessageDto,
  ) {
    return this.teamsService.updateMessage(messageId, user.id, dto.text);
  }

  @Delete('messages/:messageId')
  @HttpCode(HttpStatus.OK)
  async deleteMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.teamsService.deleteMessage(messageId, user.id, user.role);
  }

  @Post('messages/:messageId/reactions')
  @HttpCode(HttpStatus.OK)
  async toggleReaction(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: ToggleTeamReactionDto,
  ) {
    return this.teamsService.toggleReaction(messageId, user.id, dto.emoji);
  }

  @Patch('messages/:messageId/pin')
  @HttpCode(HttpStatus.OK)
  async pinMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.teamsService.pinMessage(messageId, user.id);
  }

  @Patch('messages/:messageId/unpin')
  @HttpCode(HttpStatus.OK)
  async unpinMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.teamsService.unpinMessage(messageId, user.id);
  }

  // ============================================
  // КОМАНДЫ (CRUD И УЧАСТНИКИ)
  // ============================================
  @Get()
  @HttpCode(HttpStatus.OK)
  async getMyTeams(@CurrentUser() user: UserJwtType) {
    return this.teamsService.getMyTeams(user.id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createTeam(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreateTeamDto,
  ) {
    return this.teamsService.createTeam(user.id, dto);
  }

  @Get(':teamId')
  @HttpCode(HttpStatus.OK)
  async getTeamById(
    @Param('teamId') teamId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.teamsService.getTeamById(teamId, user.id);
  }

  @Patch(':teamId')
  @HttpCode(HttpStatus.OK)
  async updateTeam(
    @Param('teamId') teamId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdateTeamDto,
  ) {
    return this.teamsService.updateTeam(teamId, user.id, dto);
  }

  @Delete(':teamId')
  @HttpCode(HttpStatus.OK)
  async deleteTeam(
    @Param('teamId') teamId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.teamsService.deleteTeam(teamId, user.id);
  }

  @Post(':teamId/invitations')
  @HttpCode(HttpStatus.OK)
  async inviteMembers(
    @Param('teamId') teamId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: InviteTeamMembersDto,
  ) {
    return this.teamsService.inviteMembers(
      teamId,
      user.id,
      dto.userIds,
      dto.message,
    );
  }

  @Delete(':teamId/invitations/:invitationId')
  @HttpCode(HttpStatus.OK)
  async cancelInvitation(
    @Param('teamId') teamId: string,
    @Param('invitationId') invitationId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.teamsService.cancelInvitation(teamId, invitationId, user.id);
  }

  @Post(':teamId/leave')
  @HttpCode(HttpStatus.OK)
  async leaveTeam(
    @Param('teamId') teamId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: TeamActionReasonDto,
  ) {
    return this.teamsService.leaveTeam(teamId, user.id, dto.reason);
  }

  @Delete(':teamId/members/:memberUserId')
  @HttpCode(HttpStatus.OK)
  async removeMember(
    @Param('teamId') teamId: string,
    @Param('memberUserId') memberUserId: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: TeamActionReasonDto,
  ) {
    return this.teamsService.removeMember(
      teamId,
      memberUserId,
      user.id,
      dto.reason,
    );
  }

  @Get(':teamId/pinned')
  @HttpCode(HttpStatus.OK)
  async getPinnedMessage(
    @Param('teamId') teamId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.teamsService.getPinnedMessage(teamId, user.id);
  }

  @Get(':teamId/messages')
  @HttpCode(HttpStatus.OK)
  async chatHistory(
    @Param('teamId') teamId: string,
    @CurrentUser() user: UserJwtType,
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.teamsService.chatHistory(
      teamId,
      user.id,
      limit ? parseInt(limit, 10) : 50,
      cursor,
    );
  }
}
