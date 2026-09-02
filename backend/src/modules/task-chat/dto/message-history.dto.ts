import { IsNotEmpty, IsString } from 'class-validator';
import { TaskMessageResponseDto } from './comment-response.dto';

export class MessageHistoryDto {
  messages: TaskMessageResponseDto[];
  @IsString()
  @IsNotEmpty()
  nextCursor?: string;
}
