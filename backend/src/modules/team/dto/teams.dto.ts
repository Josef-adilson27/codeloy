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

export class CreateTeamDto {
  @IsString()
  @IsNotEmpty({ message: 'Название команды не может быть пустым' })
  @MinLength(2, { message: 'Минимум 2 символа' })
  @MaxLength(80, { message: 'Максимум 80 символов' })
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Описание не должно превышать 500 символов' })
  description?: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(30)
  @IsUUID('4', { each: true })
  inviteeIds?: string[];
}

export class UpdateTeamDto {
  @IsOptional()
  @IsString()
  @MinLength(2, { message: 'Минимум 2 символа' })
  @MaxLength(80, { message: 'Максимум 80 символов' })
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Описание не должно превышать 500 символов' })
  description?: string;
}

export class InviteTeamMembersDto {
  @IsArray()
  @IsNotEmpty({ message: 'Выберите хотя бы одного пользователя' })
  @ArrayMaxSize(30)
  @IsUUID('4', { each: true })
  userIds: string[];

  @IsOptional()
  @IsString()
  @MaxLength(300, { message: 'Сообщение не должно превышать 300 символов' })
  message?: string;
}

export class SendTeamMessageDto {
  @IsUUID('4', { message: 'Некорректный ID команды' })
  @IsNotEmpty()
  teamId: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Сообщение не должно превышать 2000 символов' })
  text?: string;

  @IsOptional()
  @IsString()
  replyToId?: string;
}

export class UpdateTeamMessageDto {
  @IsString()
  @IsNotEmpty({ message: 'Сообщение не может быть пустым' })
  @MaxLength(2000, { message: 'Сообщение не должно превышать 2000 символов' })
  text: string;
}

export class ToggleTeamReactionDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(16)
  emoji: string;
}

export class TeamActionReasonDto {
  @IsString({ message: 'Причина должна быть строкой' })
  @IsNotEmpty({ message: 'Укажите причину' })
  @MinLength(2, { message: 'Причина должна содержать минимум 2 символа' })
  @MaxLength(500, { message: 'Причина не должна превышать 500 символов' })
  reason: string;
}
