import {
  ArrayMaxSize,
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateCommandGroupDto {
  @IsString()
  @IsNotEmpty({ message: 'Название группы не может быть пустым' })
  @MinLength(2, { message: 'Минимум 2 символа' })
  @MaxLength(80, { message: 'Максимум 80 символов' })
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(300, { message: 'Описание не должно превышать 300 символов' })
  description?: string;

  @IsOptional()
  @IsUUID('4', { message: 'Некорректный ID проекта' })
  projectId?: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(30)
  @IsUUID('4', { each: true })
  inviteeIds?: string[];
}

export class InviteCommandMembersDto {
  @IsArray()
  @IsNotEmpty({ message: 'Выберите хотя бы одного пользователя' })
  @ArrayMaxSize(30)
  @IsUUID('4', { each: true })
  userIds: string[];

  @IsOptional()
  @IsString()
  @MaxLength(300)
  message?: string;
}

export class SendCommandMessageDto {
  @IsUUID('4')
  @IsNotEmpty()
  groupId: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  text?: string;

  @IsOptional()
  @IsString()
  replyToId?: string;
}

export class UpdateCommandMessageDto {
  @IsString()
  @IsNotEmpty({ message: 'Сообщение не может быть пустым' })
  @MaxLength(2000)
  text: string;
}

export class ToggleCommandReactionDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(16)
  emoji: string;
}
