// project-bounty/dto/bounty-response.dto.ts
import { User, VoteStatus } from '@prisma/client';

export type AuthorDto = Pick<User, 'id' | 'avatar' | 'role' | 'name'>;

export type ParticipantDto = Pick<User, 'id' | 'avatar' | 'role' | 'name'>;

export class VouteResponseDto {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  votes: number;
  status: VoteStatus;
  author: AuthorDto;
  participants: ParticipantDto[];
  votersCount: number;
  isVotedByCurrentUser?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class VoteListResponseDto {
  bounties: VouteResponseDto[];
  total: number;
  stats: {
    open: number;
    picked: number;
    totalVotes: number;
    totalParticipants: number;
  };
}

export class BountyStatsDto {
  total: number;
  open: number;
  picked: number;
  closed: number;
  totalVotes: number;
  totalParticipants: number;
  hotCount: number; // заявки с >= 3 голосов
}
