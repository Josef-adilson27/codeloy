import { Module } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectController } from './project.controller';
import { NotificationsService } from '../notifications/notification.service';

@Module({
  controllers: [ProjectController],
  providers: [ProjectService, NotificationsService],
})
export class ProjectModule {}
