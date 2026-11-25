import { UserRole } from "@/api/auth/types";

export interface ChatAuthor {
  id: string;
  name: string;
  avatar: string | null;
  role: UserRole | string;
}

export interface ChatReplyPreview {
  id: string;
  text: string | null;
  type: "IMAGE" | "TEXT" | "FILE";
  authorName: string;
}

export interface ChatReaction {
  emoji: string;
  count: number;
  reactedByMe: boolean;
}

export interface ChatMessage {
  id: string;
  text: string | null;
  authorId: string;
  imageUrl: string | null;
  fileUrl: string | null;
  fileName: string | null;
  fileSize: number | null;
  fileMimeType: string | null;
  type: "IMAGE" | "TEXT" | "FILE";
  createdAt: Date | string;
  updatedAt: Date | string;
  author: ChatAuthor;
  replyTo?: ChatReplyPreview | null;
  reactions?: ChatReaction[];
  isRead?: boolean;
}

export interface SendChatMessagePayload {
  text: string | null;
  image: File | null;
  file: File | null;
  replyToId?: string;
}
