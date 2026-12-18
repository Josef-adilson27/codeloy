import { UserLevel, UserRole } from "../auth/types";

export type TeamMemberRole = "OWNER" | "ADMIN" | "MEMBER";
export type TeamInviteStatus = "PENDING" | "ACCEPTED" | "REJECTED";

export interface TeamUserBrief {
  id: string;
  name: string;
  avatar: string | null;
  role: UserRole;
  specialization?: string | null;
  level?: UserLevel;
}

export interface TeamSearchUser extends TeamUserBrief {
  memberStatus: "MEMBER" | "PENDING" | null;
}

export interface TeamMemberDto {
  id: string;
  userId: string;
  role: TeamMemberRole;
  joinedAt: string;
  user: TeamUserBrief;
}

export interface TeamOutgoingInvitationDto {
  id: string;
  teamId: string;
  inviterId: string;
  inviteeId: string;
  status: TeamInviteStatus;
  message: string | null;
  createdAt: string;
  invitee: TeamUserBrief;
  inviter: TeamUserBrief;
}

export interface TeamProjectSummaryDto {
  id: string;
  name: string;
  description: string | null;
  status: "ACTIVE" | "COMPLETED" | "PAUSED" | "ARCHIVED";
  area: string;
  techStack: string[];
  progress: number;
  tasksTotal: number;
  tasksCompleted: number;
  currentTeamCount: number;
  maxTeamCount: number;
  teamleadId: string;
  rating: number;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
}

export interface TeamDto {
  id: string;
  name: string;
  description: string | null;
  ownerId: string;
  owner: TeamUserBrief;
  myRole: TeamMemberRole;
  membersCount: number;
  pendingInvitationsCount: number;
  messagesCount: number;
  members: TeamMemberDto[];
  pendingInvitations?: TeamOutgoingInvitationDto[];
  projects?: TeamProjectSummaryDto[];
  chat: {
    lastMessage: string | null;
    lastMessageAuthor: string | null;
    lastMessageText: string | null;
    lastMessageTime: string | null;
  };
  createdAt: string;
  updatedAt: string;
}

export interface TeamInvitationDto {
  id: string;
  teamId: string;
  inviterId: string;
  inviteeId: string;
  status: TeamInviteStatus;
  message: string | null;
  createdAt: string;
  team: {
    id: string;
    name: string;
    description: string | null;
    membersCount: number;
    owner: TeamUserBrief;
  };
  inviter: TeamUserBrief;
}

export interface TeamMessageDto {
  id: string;
  teamId: string;
  authorId: string;
  text: string | null;
  imageUrl: string | null;
  fileUrl: string | null;
  fileName: string | null;
  fileSize: number | null;
  fileMimeType: string | null;
  type: "IMAGE" | "TEXT" | "FILE";
  createdAt: string | Date;
  updatedAt: string | Date;
  author: TeamUserBrief;
  replyTo?: {
    id: string;
    text: string | null;
    type: "IMAGE" | "TEXT" | "FILE";
    authorName: string;
  } | null;
  reactions?: { emoji: string; count: number; reactedByMe: boolean }[];
}

export interface TeamMessageHistoryDto {
  messages: TeamMessageDto[];
  nextCursor?: string;
}

export interface CreateTeamPayload {
  name: string;
  description?: string;
  inviteeIds?: string[];
}

export interface UpdateTeamPayload {
  name?: string;
  description?: string;
}

export interface InviteTeamMembersPayload {
  userIds: string[];
  message?: string;
}

export interface SendTeamMessagePayload {
  teamId: string;
  text: string | null;
  image: File | null;
  file: File | null;
  replyToId?: string;
}
