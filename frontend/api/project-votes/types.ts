import { User } from "../auth/types";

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

export type VotingProjectStatus =
  | "OPEN_FOR_TEAMLEAD"
  | "PICKED_BY_TEAMLEAD"
  | "LAUNCHED"
  | "ARCHIVED";

export interface GetVotingProjectsResponse {
  projects: VotingProject[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GetVotingProjectsParams {
  page?: number;
  limit?: number;
  status?: VotingProjectStatus;
  techStack?: string;
  search?: string;
  initiatorId?: string;
  sortBy?: "votes" | "createdAt" | "updatedAt" | "name";
  sortOrder?: "asc" | "desc";
}

export interface VoteAuthor {
  id: string;
  name: string;
  avatar: string;
  role: string;
}

export interface VotingProject {
  id: string;
  name: string;
  title?: string;
  description: string;
  techStack: string[];
  votes?: number;
  votesList: Votes[];
  status: VotingProjectStatus;
  archivedAt?: string | null;
  unassignedSince?: string | null;
  initiatorId?: string | null;
  initiator?: VoteAuthor;
  participantsCount?: number;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
}

interface Comment {
  id: string;
  userId?: string;
  text?: string;
  createdAt?: string;
  user: {
    id: string;
    name: string;
    avatar: string;
    role?: string;
  };
}
export interface Votes {
  id?: string;
  userId: string;
  votingProjectId: string;
  createdAt: string;
  votingProject?: VotingProject;
  user: User;
}

export interface CreateVotingProject {
  name: string;
  description: string;
  techStack: string[] | string;
}

export type UpdateProjectVouteDto = Partial<CreateVotingProject>;

export interface VoteStats {
  total: number;
  byStatus: {
    open: number;
    picked: number;
    closed: number;
  };
  totalVotes: number;
  uniqueVoters: number;
  hotProjects: number;
}

export interface ToggleVoteResult {
  voted: boolean;
}

export interface DeleteResult {
  success: boolean;
}

export interface PickUpResult extends VotingProject {
  teamId: string;
  participantsCount: number;
}

export interface LaunchProject {
  votingProjectId: string;
  projectUrl: string;
  acceptedDeveloperIds: string[];
  rejectedDeveloperIds: string[];
}
