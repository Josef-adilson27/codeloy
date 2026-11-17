import { UserRole } from "../auth/types";

export interface MessageAuthor {
  id: string;
  name: string;
  avatar: string | null;
  role: UserRole;
}

export interface MessageResponseDto {
  id: string;
  text: string | null;
  projectId: string;
  authorId: string;
  imageUrl: string | null;
  fileUrl: string | null;
  fileName: string | null;
  fileSize: number | null;
  fileMimeType: string | null;
  type: "IMAGE" | "TEXT" | "FILE";
  createdAt: Date;
  updatedAt: Date;
  author: MessageAuthor;
  replyTo?: {
    id: string;
    text: string | null;
    type: "IMAGE" | "TEXT" | "FILE";
    authorName: string;
  } | null;
  reactions?: { emoji: string; count: number; reactedByMe: boolean }[];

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
  text: string | null;
  image: File | null;
  file: File | null;
  projectId: string;
  replyToId?: string;
}

export type PinnedMessageDto = Pick<
  MessageResponseDto,
  "id" | "projectId" | "authorId" | "text" | "type" | "imageUrl" | "fileName" | "createdAt" | "author"
> & { pinnedAt: string; pinnedBy: string };