import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateVoteCommentDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Комментарий должен быть строкой' })
  @MinLength(1, { message: 'Комментарий не может быть пустым' })
  @MaxLength(2000, { message: 'Комментарий не должен превышать 2000 символов' })
  text: string;

  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() ? value.trim() : undefined,
  )
  @IsString({ message: 'Некорректный идентификатор родительского комментария' })
  parentId?: string;
}

export class UpdateVoteCommentDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Комментарий должен быть строкой' })
  @MinLength(1, { message: 'Комментарий не может быть пустым' })
  @MaxLength(2000, { message: 'Комментарий не должен превышать 2000 символов' })
  text: string;
}

export class LeaveVotingProjectDto {
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() ? value.trim() : undefined,
  )
  @IsString({ message: 'Причина должна быть строкой' })
  @MaxLength(500, { message: 'Причина не должна превышать 500 символов' })
  reason?: string;
}

export class LaunchVotingProjectDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Ссылка на проект должна быть строкой' })
  @MinLength(1, { message: 'Укажите ссылку на созданный проект' })
  @MaxLength(500, { message: 'Ссылка не должна превышать 500 символов' })
  @Matches(/^(https?:\/\/[^\s]+|\/(?!\/)[^\s]*)$/, {
    message:
      'Укажите корректную ссылку на проект (начинается с https://, http:// или /)',
  })
  projectUrl: string;

  @Transform(({ value }) => (Array.isArray(value) ? value : []))
  @IsArray({ message: 'Список принятых участников должен быть массивом' })
  @ArrayMaxSize(100)
  @IsString({ each: true })
  acceptedDeveloperIds: string[];

  @Transform(({ value }) => (Array.isArray(value) ? value : []))
  @IsArray({ message: 'Список отклонённых участников должен быть массивом' })
  @ArrayMaxSize(100)
  @IsString({ each: true })
  rejectedDeveloperIds: string[];
}