import { User } from '@prisma/client';

export class MessageResponseDto {
  id: string;
  content: string;
  projectId: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
  author: {
    id: string;
    name: string;
    avatar: string | null;
    role: string;
  };
}
