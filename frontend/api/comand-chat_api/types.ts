import { UserRole } from "../auth/types";

export interface CommandChatUserBrief {
  id: string;
  name: string;
  avatar: string | null;
  role: UserRole;
  specialization?: string | null;
}

export interface CommandChatSearchUser extends CommandChatUserBrief {
  isTeammate: boolean;
  memberStatus: "MEMBER" | "PENDING" | null;
}

export interface CommandChatMemberDto {
  id: string;
  userId: string;
  role: "TEAMLEAD" | "MEMBER";
  joinedAt: string;
  user: CommandChatUserBrief;
}

export interface CommandChatGroupDto {
  id: string;
  name: string;
  description: string | null;
  teamleadId: string;
  projectId: string | null;
  project: { id: string; name: string } | null;
  teamlead: CommandChatUserBrief;
  myRole: "TEAMLEAD" | "MEMBER";
  membersCount: number;
  pendingInvitationsCount: number;
  members: CommandChatMemberDto[];
  chat: {
    lastMessage: string | null;
    lastMessageAuthor: string | null;
    lastMessageText: string | null;
    lastMessageTime: string | null;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CommandChatInvitationDto {
  id: string;
  groupId: string;
  senderId: string;
  receiverId: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  message: string | null;
  createdAt: string;
  group: {
    id: string;
    name: string;
    description: string | null;
    project: { id: string; name: string } | null;
    membersCount: number;
  };
  sender: CommandChatUserBrief;
}

export interface CommandMessageResponseDto {
  id: string;
  groupId: string;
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
  author: CommandChatUserBrief;
  replyTo?: {
    id: string;
    text: string | null;
    type: "IMAGE" | "TEXT" | "FILE";
    authorName: string;
  } | null;
  reactions?: { emoji: string; count: number; reactedByMe: boolean }[];
}

export interface CommandMessageHistoryDto {
  messages: CommandMessageResponseDto[];
  nextCursor?: string;
}

export interface CreateCommandGroupPayload {
  name: string;
  description?: string;
  projectId?: string;
  inviteeIds?: string[];
}

export interface InviteCommandMembersPayload {
  userIds: string[];
  message?: string;
}

export interface SendCommandMessagePayload {
  groupId: string;
  text: string | null;
  image: File | null;
  file: File | null;
  replyToId?: string;
}
