import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JoinInvitationsService } from './join-invitations.service';
import { CreateJoinInvitigDto } from './dto/create-join-invitig.dto';
import { UpdateJoinInvitigDto } from './dto/update-join-invitig.dto';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import {type UserJwtType } from '../auth/user.types.ts/user.types';
import { UserPosition } from '@prisma/client';
import { Level } from '../project/dto/create-project.dto';


@Controller('join_invitations')
@UseGuards(JwtAuthGuard)
export class JoinInvitationsController {
  constructor(private readonly invitationsService: JoinInvitationsService) {}


  @Post('create_invitation')
  createRequest(
    @Body()
    data: {
      projectId: string;
      position: UserPosition;
      level: Level;
      receiverId: string;
    },
    @CurrentUser() user: UserJwtType,
  ) {
    return this.invitationsService.createInvitationByTeamlead(user, data);
  }


  // ============================================
  // 2. ТИМЛИД ОТКЛОНЯЕТ ЗАЯВКУ ОТ РАЗРАБОТЧИКА
  // ============================================
  @Post('reject_invite/:requestId')
  @HttpCode(HttpStatus.OK)
  async rejectInvitationByDeveloper(@Param('requestId') requestId: string) {
    return await this.invitationsService.rejectInvitationByDeveloper(requestId);
  }

  @Post('accept_invite/:requestId')
  @HttpCode(HttpStatus.OK)
  async acceptInvitationByDeveloper(@Param('requestId') requestId: string) {
    return await this.invitationsService.acceptInvitationByDeveloper(requestId);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getTeamleadInvitations(@CurrentUser() user: UserJwtType) {
    return  await this.invitationsService.getInvitationsForTeamlead(user.id);
  }
  
}
