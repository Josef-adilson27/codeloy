// types/vote.types.ts

import { VotingProjectStatus } from "./types/types";




// ============================================
// DTO ТИПЫ
// ============================================

export type CreateProjectVoteDto = {
  title: string;
  description: string;
  techStack: string[];
};

export type UpdateProjectVoteDto = Partial<CreateProjectVoteDto>;

// ============================================
// RESPONSE ТИПЫ
// ============================================

export type AuthorDto = {
  id: string;
  name: string;
  avatar: string;
  role: string;
};

export type ParticipantDto = {
  id: string;
  name: string;
  avatar: string;
  role: string;
};

export type VoteResponseDto = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  votes: number;
  status: VotingProjectStatus;
  author: AuthorDto;
  participants: ParticipantDto[];
  votersCount: number;
  isVotedByCurrentUser?: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type VoteListResponseDto = {
  bounties: VoteResponseDto[];
  total: number;
  stats: {
    open: number;
    picked: number;
    totalVotes: number;
    totalParticipants: number;
  };
};

export type BountyStatsDto = {
  total: number;
  open: number;
  picked: number;
  closed: number;
  totalVotes: number;
  totalParticipants: number;
  hotCount: number; // заявки с >= 3 голосов
};