import { UserRole } from "../auth/types";

export interface DirectMessageAuthor {
  id: string;
  name: string;
  avatar: string | null;
  role: UserRole;
}

export interface DirectMessageResponseDto {
  id: string;
  text: string | null;
  senderId: string;
  receiverId: string;
  projectId?: string | null;
  imageUrl: string | null;
  fileUrl: string | null;
  fileName: string | null;
  fileSize: number | null;
  fileMimeType: string | null;
  type: "IMAGE" | "TEXT" | "FILE";
  isRead: boolean;
  readAt?: Date | string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
  sender: DirectMessageAuthor;
  receiver?: DirectMessageAuthor;
  replyTo?: {
    id: string;
    text: string | null;
    type: "IMAGE" | "TEXT" | "FILE";
    senderName: string;
  } | null;
}

export interface DirectMessageHistoryDto {
  messages: DirectMessageResponseDto[];
  nextCursor?: string;
}

export interface DirectConversationDto {
  peer: DirectMessageAuthor & { isOnline: boolean };
  lastMessage: string | null;
  lastMessageTime: string | null;
  unreadCount: number;
}

export interface DirectUnreadCountDto {
  total: number;
  bySender: Record<string, number>;
}

export interface SendDirectMessageDto {
  receiverId: string;
  text?: string | null;
  image?: File | null;
  file?: File | null;
  projectId?: string;
  replyToId?: string;
}

export type DirectChatSseEvent =
  | { type: "connected"; userId: string }
  | { type: "new_direct_message"; message: DirectMessageResponseDto }
  | { type: "direct_message_updated"; message: DirectMessageResponseDto }
  | {
      type: "direct_message_deleted";
      messageId: string;
      senderId: string;
      receiverId: string;
    }
  | {
      type: "direct_messages_read";
      readerId: string;
      peerId: string;
      readAt: string;
    };
