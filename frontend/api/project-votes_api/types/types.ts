import { User } from "@/api/auth/types";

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
  title: string;
  description: string;
  techStack: string[];
  votesList: Votes[];
  status: VotingProjectStatus;
  initiator?: VoteAuthor ;
  participantsCount: number;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
}

interface Comment {
  id: string;
  userId: string;
  text: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
    avatar: string;
  };
}
export interface Votes {
  id: string;
  userId: string;
  votingProjectId: string;
  createdAt: string;
  votingProject: VotingProject;
  user: User;
}

export interface CreateVotingProject {
  name: string;
  description: string;
  techStack: string;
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


 export interface LaunchProject{
    votingProjectId: string;
    projectUrl: string;
    acceptedDeveloperIds: string[];
    rejectedDeveloperIds: string[];
  }