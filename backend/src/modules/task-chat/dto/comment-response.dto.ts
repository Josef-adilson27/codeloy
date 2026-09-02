// task-comments/dto/comment-response.dto.ts
export class TaskMessageResponseDto {
  id: string;
  content: string;
  taskId: string;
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