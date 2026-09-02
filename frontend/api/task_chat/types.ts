// types/task-comment.types.ts
export interface CommentAuthor {
  id: string;
  name: string;
  avatar: string | null;
}

export interface CommentResponseDto {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  author: CommentAuthor;
  taskId: string;
  parentCommentId?: string;
  replies?: CommentResponseDto[];
  _count?: {
    replies: number;
  };
}

export interface CreateCommentDto {
  taskId: string;
  content: string;
  parentCommentId?: string;
}

export interface UpdateCommentDto {
  content: string;
}