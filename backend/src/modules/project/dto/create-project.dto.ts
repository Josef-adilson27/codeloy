// dto/create-project.dto.ts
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
  @MaxLength(8000, { message: 'Описание не должно превышать 8000 символов' })
  description: string;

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

export function StringToArrayWithCapitalize(separator: string = ',') {
  return Transform(({ value }) => {
    const capitalize = (str: string) => {
      if (!str) return '';
      const trimmed = str.trim();
      if (!trimmed) return '';
      return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
    };

    if (typeof value === 'string') {
      return value.split(separator).map(capitalize).filter(Boolean);
    }

    if (Array.isArray(value)) {
      return value
        .map((item) => (typeof item === 'string' ? capitalize(item) : item))
        .filter(Boolean);
    }

    return [];
  });
}