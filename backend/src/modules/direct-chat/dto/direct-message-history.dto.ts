import { IsNotEmpty, IsString } from 'class-validator';
import { DirectMessageResponseDto } from './direct-message-response.dto';

export class DirectMessageHistoryDto {
  messages: DirectMessageResponseDto[];

  @IsString()
  @IsNotEmpty()
  nextCursor?: string;
}
