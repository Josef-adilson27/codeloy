import { ProjectMessageType } from '@prisma/client';

export class DirectMessageUserDto {
  id: string;
  name: string;
  avatar: string | null;
  role: string;
}

export class DirectMessageResponseDto {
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
  type: ProjectMessageType;
  isRead: boolean;
  readAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
  sender: DirectMessageUserDto;
  receiver?: DirectMessageUserDto;
  replyTo?: {
    id: string;
    text: string | null;
    type: ProjectMessageType;
    senderName: string;
  } | null;
}
