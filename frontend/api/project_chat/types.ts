import { UserRole } from "../auth/types";


export interface MessageAuthor {
  id: string;
  name: string;
  avatar: string | null;
  role: UserRole;
}

export interface MessageResponseDto {
  id: string;
  content: string;
  projectId: string;
  authorId: string;
  author: MessageAuthor;
  createdAt: string;
  updatedAt: string;
}

export interface MessageHistoryDto {
  messages: MessageResponseDto[];
  nextCursor?: string;
}

export interface ProjectWithChatDto {
  id: string;
  name: string;
  description: string;
  status: string;
  participantsCount: number;
  maxParticipants: number;
  chat: {
    lastMessage: string | null;
    lastMessageTime: string | null;
  };
}

export interface SendMessageDto {
  content: string;
  projectId: string;
}