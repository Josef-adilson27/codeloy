import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { StringToArrayWithCapitalize } from '../../utils/dto.utils';
import { ProjectReqiuredRoleDto } from './project-reqiured-role-dto';

const trimString = () =>
  Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));

export class UpdateProjectDto {
  @trimString()
  @IsOptional()
  @IsString({ message: 'Название проекта должно быть строкой' })
  @ValidateIf((_o, value) => value !== undefined && value !== null && value !== '')
  @MinLength(3, { message: 'Название должно содержать минимум 3 символа' })
  @MaxLength(100, { message: 'Название не должно превышать 100 символов' })
  name?: string;

  @trimString()
  @IsOptional()
  @IsString({ message: 'Описание проекта должно быть строкой' })
  @ValidateIf((_o, value) => value !== undefined && value !== null && value !== '')
  @MinLength(10, { message: 'Описание должно содержать минимум 10 символов' })
  @MaxLength(500, { message: 'Описание не должно превышать 500 символов' })
  description?: string;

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
  @IsOptional()
  @IsArray({ message: 'Технологии должны быть массивом' })
  @IsString({ each: true, message: 'Каждая технология должна быть строкой' })
  techStack?: string[];

  @trimString()
  @IsOptional()
  @IsString({ message: 'GitHub URL должен быть строкой' })
  @ValidateIf((_o, value) => value !== undefined && value !== null && value !== '')
  @IsUrl(
    { require_protocol: true, protocols: ['http', 'https'] },
    { message: 'Введите корректный URL (http:// или https://)' },
  )
  @MaxLength(500, { message: 'Ссылка не должна превышать 500 символов' })
  githubUrl?: string;

  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() === ''
      ? null
      : typeof value === 'string'
        ? value.trim()
        : value,
  )
  @IsOptional()
  @ValidateIf((_o, value) => value !== null && value !== undefined && value !== '')
  @IsUrl(
    { require_protocol: true, protocols: ['http', 'https'] },
    { message: 'Введите корректный URL (http:// или https://)' },
  )
  @MaxLength(500, { message: 'Ссылка не должна превышать 500 символов' })
  liveUrl?: string | null;

  @trimString()
  @IsOptional()
  @IsString({ message: 'Область разработки должна быть строкой' })
  @MaxLength(100, {
    message: 'Область разработки не должна превышать 100 символов',
  })
  area?: string;

  @IsOptional()
  @IsArray({ message: 'Роли должны быть массивом' })
  @ValidateNested({ each: true })
  @Type(() => ProjectReqiuredRoleDto)
  requiredRoles?: ProjectReqiuredRoleDto[];
}
