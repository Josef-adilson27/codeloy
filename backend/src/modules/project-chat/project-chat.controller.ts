import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ProjectChatService } from './project-chat.service';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { SendMessageDto } from './dto/send-message.dto';
import { PrismaService } from '../prisma/prisma.service';
import { type Response } from 'express';

@Controller('project_chat')
@UseGuards(JwtAuthGuard)
export class ProjectChatController {

  constructor(
    private readonly chatService: ProjectChatService,
    private prisma: PrismaService,
  ) {}
  
  // ============================================
  // SSE: Поток сообщений (реальное время)
  // ============================================
  @Get('stream/:projectId')
  async streamMessages(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Res() response: Response,
    @Req() req: any,
  ) {
    // Проверяем участие
    const participant = await this.prisma.projectParticipant.findUnique({
      where: { projectId_userId: { projectId, userId: user.id } },
    });
    if (!participant) throw new ForbiddenException('Вы не участник проекта');

    // Настраиваем SSE
    response.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });

    // Отправляем историю при подключении
    const history = await this.chatService.getMessages(projectId, user.id, 50);
    response.write(
      `data: ${JSON.stringify({ type: 'history', ...history })}\n\n`,
    );

    // Регистрируем клиента
    this.chatService.addClient(projectId, response);

    req.on('close', () => {
      this.chatService.removeClient(projectId, response);
    });
  }

  // ============================================
  // История сообщений (HTTP)
  // ============================================
  @Get(':projectId/messages')
  @HttpCode(HttpStatus.OK)
  async getMessages(
    @Param('projectId') projectId: string,
    @CurrentUser() user: UserJwtType,
    @Query('limit') limit?: string,
    @Query('cursor') cursor?: string,
  ) {
    return this.chatService.getMessages(
      projectId,
      user.id,
      limit ? parseInt(limit) : 50,
      cursor,
    );
  }

  // ============================================
  // Отправить сообщение
  // ============================================
  @Post('send')
  @HttpCode(HttpStatus.CREATED)
  async sendMessage(
    @CurrentUser() user: UserJwtType,
    @Body() dto: SendMessageDto,
  ) {
    return this.chatService.sendMessage(dto.projectId, user.id, dto.content);
  }

  // ============================================
  // Удалить сообщение
  // ============================================
  @Delete('messages/:messageId')
  @HttpCode(HttpStatus.OK)
  async deleteMessage(
    @Param('messageId') messageId: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.chatService.deleteMessage(messageId, user.id, user.role);
  }

  // ============================================
  // Получить проекты с чатами
  // ============================================
  @Get('projects')
  @HttpCode(HttpStatus.OK)
  async getProjectsWithChats(@CurrentUser() user: UserJwtType) {
    return this.chatService.getProjectsWithChats(user.id);
  }
}
