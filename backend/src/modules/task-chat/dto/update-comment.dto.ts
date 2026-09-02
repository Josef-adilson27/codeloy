// task-comments/dto/update-comment.dto.ts
import { IsString, IsOptional, MaxLength } from 'class-validator';

export class UpdateCommentDto {
  @IsString()
  @IsOptional()
  @MaxLength(2000, { message: 'Комментарий не должен превышать 2000 символов' })
  content?: string;
}