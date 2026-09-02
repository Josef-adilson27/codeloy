import { IsString, IsNotEmpty, MaxLength, IsUUID } from 'class-validator';

export class SendTaskMessageDto {
  @IsString()
  @IsNotEmpty()
  projectId: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000, { message: 'Сообщение не должно превышать 2000 символов' })
  content: string;
}