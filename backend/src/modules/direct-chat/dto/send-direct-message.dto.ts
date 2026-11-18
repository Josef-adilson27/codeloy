import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
} from 'class-validator';

export class SendDirectMessageDto {
  @IsString()
  @IsNotEmpty({ message: 'Получатель обязателен' })
  receiverId: string;

  @IsString()
  @IsOptional()
  projectId?: string;

  @IsString()
  @IsOptional()
  @MaxLength(2000, { message: 'Сообщение не должно превышать 2000 символов' })
  text?: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(2000, { message: 'Сообщение не должно превышать 2000 символов' })
  replyToId?: string;
}
