export type VoteStatus = 'OPEN' | 'PICKED' | 'CLOSED';

export interface VoteAuthor {
  id: string;
  name: string;
  avatar: string | null;
}

export interface VotingProject {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  votes: number;
  status: VoteStatus;
  author: VoteAuthor;
  isVotedByCurrentUser: boolean;
  participantsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface VoteListResponseDto extends VotingProject {}

export type VoteResponseDto = VotingProject[];

export interface CreateVotingProject {
  title: string;
  description: string;
  techStack?: string[];
}

export type UpdateProjectVouteDto = Partial<CreateVotingProject>;

export interface PickProjectVouteDto {
  teamId: string;
}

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
