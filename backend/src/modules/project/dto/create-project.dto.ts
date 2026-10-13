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
} from 'class-validator';

import { Transform, Type } from 'class-transformer';
import { ProjectReqiuredRoleDto } from './project-reqiured-role-dto';

export class CreateProjectDto {
  @IsString()
  @IsNotEmpty({ message: 'Название проекта обязательно' })
  @MinLength(3, { message: 'Название должно содержать минимум 3 символа' })
  @MaxLength(100, { message: 'Название не должно превышать 100 символов' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Описание проекта обязательно' })
  @MinLength(10, { message: 'Описание должно содержать минимум 10 символов' })
  @MaxLength(2000, { message: 'Описание не должно превышать 2000 символов' })
  description: string;

  @StringToArrayWithCapitalize()
  @IsArray({ message: 'Технологии должны быть массивом' })
  @IsString({ each: true, message: 'Каждая технология должна быть строкой' })
  @ArrayMinSize(1, { message: 'Укажите хотя бы одну технологию' })
  techStack: string[];

  @IsUrl({ require_protocol: true }, { message: 'Введите корректный URL' })
  @MaxLength(500, { message: 'Ссылка не должна превышать 500 символов' })
  githubUrl: string;

  @IsOptional()
  @IsUrl({ require_protocol: true }, { message: 'Введите корректный URL' })
  @MaxLength(500, { message: 'Ссылка не должна превышать 500 символов' })
  liveUrl?: string;

  @IsString({
    message: 'Область должна присутсвовать ',
  })
  area: string;

  @IsNotEmpty({ message: 'Выберите хотя бы одну роль' })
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
