import { Module } from '@nestjs/common';
import { ProjectVoteService } from './projectVotes.service';
import { ProjectVoteController } from './projectVotes.controller';

@Module({
  controllers: [ProjectVoteController],
  providers: [ProjectVoteService],
})
export class VotesModule {}
