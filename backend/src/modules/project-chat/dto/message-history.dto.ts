import { IsNotEmpty, IsString } from 'class-validator';
import { MessageResponseDto } from './message-response.dto';

export class MessageHistoryDto {
  messages: MessageResponseDto[];
  @IsString()
  @IsNotEmpty()
  nextCursor?: string;
}
