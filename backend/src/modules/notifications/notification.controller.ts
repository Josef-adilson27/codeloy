import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  Query,
  UseGuards,
} from '@nestjs/common';
import { NotificationsService } from './notification.service';
import { CreateNotificationDto } from './dto/create-notification.dto';

import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { type User } from '@prisma/client';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';

@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  async getNotifications(@CurrentUser() user: User) {
    return this.notificationsService.getNotifications(user.id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteNotification(@Param('id') id: string) {
    return this.notificationsService.deleteOne(id);
  }

  @Delete()
  @HttpCode(HttpStatus.OK)
  async deleteAllNotifications(@CurrentUser() user: User) {
    return this.notificationsService.deleteAll(user.id);
  }

}