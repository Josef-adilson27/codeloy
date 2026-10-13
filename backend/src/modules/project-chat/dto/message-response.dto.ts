import { ProjectMessageType } from '@prisma/client';

export class MessageResponseDto {
  id: string;
  text: string | null;
  projectId: string;
  authorId: string;
  imageUrl: string | null;
  fileUrl: string | null;
  fileName: string | null;
  fileSize: number | null;
  fileMimeType: string | null;
  type: ProjectMessageType;
  createdAt: Date;
  updatedAt: Date;
  author: {
    id: string;
    name: string;
    avatar: string | null;
    role: string;
  };
  replyTo?: {
    id: string;
    text: string | null;
    type: ProjectMessageType;
    authorName: string;
  } | null;
}
