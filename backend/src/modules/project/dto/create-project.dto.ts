import {
  IsString,
  IsNotEmpty,
  IsArray,
  IsOptional,
  Min,
  Max,
  IsEnum,
  IsUrl,
  MaxLength,
  MinLength,
  ValidateNested,
  ArrayMinSize,
  IsNumber,
  ValidateIf,
} from 'class-validator';

import { Transform, Type } from 'class-transformer';
import { ProjectReqiuredRoleDto } from './project-reqiured-role-dto';
import { StringToArrayWithCapitalize } from '../../utils/dto.utils';

const trimString = () =>
  Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));

export class CreateProjectDto {
  @trimString()
  @IsString()
  @IsNotEmpty({ message: 'Название проекта обязательно' })
  @MinLength(3, { message: 'Название должно содержать минимум 3 символа' })
  @MaxLength(100, { message: 'Название не должно превышать 100 символов' })
  name: string;

  @trimString()
  @IsString()
  @IsNotEmpty({ message: 'Описание проекта обязательно' })
  @MinLength(10, { message: 'Описание должно содержать минимум 10 символов' })
  @MaxLength(500, { message: 'Описание не должно превышать 500 символов' })
  description: string;

  @trimString()
  @IsOptional()
  @IsString({ message: 'Markdown-контент должен быть строкой' })
  @MaxLength(50000, {
    message: 'Markdown-контент не должен превышать 50 000 символов',
  })
  markdownContent?: string;

  @trimString()
  @IsOptional()
  @IsString({ message: 'ADR должен быть строкой' })
  @MaxLength(50000, {
    message: 'ADR не должен превышать 50 000 символов',
  })
  adrContent?: string;

  @StringToArrayWithCapitalize()
  @IsArray({ message: 'Технологии должны быть массивом' })
  @IsString({ each: true, message: 'Каждая технология должна быть строкой' })
  @ArrayMinSize(1, { message: 'Укажите хотя бы одну технологию' })
  techStack: string[];

  @trimString()
  @IsUrl(
    { require_protocol: true, protocols: ['http', 'https'] },
    { message: 'Введите корректный URL (http:// или https://)' },
  )
  @MaxLength(500, { message: 'Ссылка не должна превышать 500 символов' })
  githubUrl: string;

  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() === ''
      ? null
      : typeof value === 'string'
        ? value.trim()
        : value,
  )
  @IsOptional()
  @ValidateIf((o) => o.liveUrl !== null && o.liveUrl !== undefined && o.liveUrl !== '')
  @IsUrl(
    { require_protocol: true, protocols: ['http', 'https'] },
    { message: 'Введите корректный URL (http:// или https://)' },
  )
  @MaxLength(500, { message: 'Ссылка не должна превышать 500 символов' })
  liveUrl?: string | null;

  @trimString()
  @IsString({ message: 'Область разработки обязательна' })
  @IsNotEmpty({ message: 'Область разработки обязательна' })
  area: string;

  @IsArray({ message: 'Роли должны быть массивом' })
  @ArrayMinSize(1, { message: 'Добавьте хотя бы одну роль в проект' })
  @ValidateNested({ each: true })
  @Type(() => ProjectReqiuredRoleDto)
  requiredRoles: ProjectReqiuredRoleDto[];
}
