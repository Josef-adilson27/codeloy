import { Module } from '@nestjs/common';
import { ProjectVoteController } from './projectVotes.controller';
import { NotificationsService } from '../notifications/notification.service';
import { ProjectVotesCommentController } from './projectVotes.comment.controller';
import { ProjectVoteService } from './projectVotes.service';
import { ProjectVotesCommentService } from './ProjectVotesCommentService';

@Module({
  controllers: [ProjectVoteController, ProjectVotesCommentController],
  providers: [
    ProjectVoteService,
    ProjectVotesCommentService,
    NotificationsService,
  ],
})
export class VotesModule {}
