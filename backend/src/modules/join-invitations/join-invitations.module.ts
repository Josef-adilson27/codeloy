import { Module } from '@nestjs/common';
import { JoinInvitationsController } from './join-invitations.controller';
import { JoinInvitationsService } from './join-invitations.service';
import { NotificationsService } from '../notifications/notification.service';


@Module({
  controllers: [JoinInvitationsController],
  providers: [JoinInvitationsService,  NotificationsService],
})
export class JoinInvitigsModule {}
