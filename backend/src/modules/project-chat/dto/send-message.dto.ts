import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsUUID,
  IsOptional,
} from 'class-validator';

export class SendMessageDto {
  @IsString()
  @IsNotEmpty()
  projectId: string;

  @IsString()
  @IsOptional()
  @MaxLength(2000, { message: 'Сообщение не должно превышать 2000 символов' })
  text: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(2000, { message: 'Сообщение не должно превышать 2000 символов' })
  replyToId: string | undefined;
}
