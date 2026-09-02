import { Module } from '@nestjs/common';
import { JoinRequestsController } from './join-requests.controller';
import { JoinRequestsService } from './join-requests.service';
import { NotificationsService } from '../notifications/notification.service';

@Module({
  controllers: [JoinRequestsController],
  providers: [JoinRequestsService, NotificationsService],
})
export class JoinRequestsModule {}
