import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, UseGuards } from '@nestjs/common';
import { JoinRequestsService } from './join-requests.service';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { UserPosition } from '@prisma/client';
import { Level } from '../project/dto/create-project.dto';

@UseGuards(JwtAuthGuard)
@Controller('join_requests')
export class JoinRequestsController {

  constructor(private readonly joinRequestsService: JoinRequestsService) {}
  
  @Get()
  async getRequests(@CurrentUser() user: UserJwtType) {
    return await this.joinRequestsService.getRequestsForTeamlead(user.id);
  }


  // ============================================
  // 1. РАЗРАБОТЧИК ПОДАЕТ ЗАЯВКУ НА ВСТУПЛЕНИЕ
  // ============================================
  @Post('create_request')
  @HttpCode(HttpStatus.CREATED)
  async createRequestByDeveloper(
    @CurrentUser() user: UserJwtType,
    @Body()
    data: {
      projectId: string;
      position: UserPosition
    },
  ) {
    return await this.joinRequestsService.createRequestByDeveloper(user, data);
  }


  @Post('accept_request/:requestId')
  @HttpCode(HttpStatus.OK)
  async acceptRequest(@Param('requestId') requestId: string) {
    return await this.joinRequestsService.accepRequestByTeamlead(requestId);
  }
  
  @Post('reject_request/:requestId')
  async rejectRequest(@Param('requestId') requestId: string) {
    return await this.joinRequestsService.rejectRequestByTeamlead(requestId);
  }
  
}