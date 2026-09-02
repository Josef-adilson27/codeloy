// task-comments/dto/create-comment.dto.ts
import { IsString, IsNotEmpty, MaxLength, IsUUID, IsOptional } from 'class-validator';

export class CreateCommentDto {
  @IsUUID()
  @IsNotEmpty()
  taskId: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000, { message: 'Комментарий не должен превышать 2000 символов' })
  content: string;

  @IsOptional()
  @IsUUID()
  parentCommentId?: string; // Для вложенных комментариев (опционально)
}