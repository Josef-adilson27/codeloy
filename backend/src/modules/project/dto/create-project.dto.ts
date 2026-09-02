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
import { Area, ProjectLevel } from '@prisma/client';
import { Transform, Type } from 'class-transformer';

export enum Level {
  JUNIOR = 'JUNIOR',
  MIDDLE = 'MIDDLE',
  SENIOR = 'SENIOR',
}

export enum TechStack {
  REACT = 'React',
  NEXT_JS = 'Next.js',
  TYPESCRIPT = 'TypeScript',
  JAVASCRIPT = 'JavaScript',
  NODE_JS = 'Node.js',
  PYTHON = 'Python',
  JAVA = 'Java',
  GO = 'Go',
  RUST = 'Rust',
  CSHARP = 'C#',
  PHP = 'PHP',
  RUBY = 'Ruby',
  SWIFT = 'Swift',
  KOTLIN = 'Kotlin',
  DOCKER = 'Docker',
  KUBERNETES = 'Kubernetes',
  AWS = 'AWS',
  AZURE = 'Azure',
  GCP = 'GCP',
  POSTGRESQL = 'PostgreSQL',
  MONGODB = 'MongoDB',
  REDIS = 'Redis',
  ELASTICSEARCH = 'Elasticsearch',
  GRAPHQL = 'GraphQL',
  REST_API = 'REST API',
  GRPC = 'gRPC',
  WEBSOCKET = 'WebSocket',
  TAILWIND = 'Tailwind',
  SASS = 'SASS',
  VUE_JS = 'Vue.js',
  ANGULAR = 'Angular',
  SVELTE = 'Svelte',
}

export class RoleDto {
  @IsString()
  @IsNotEmpty({ message: 'Название позиции обязательно' })
  position: string;

  @IsEnum(Level)
  @IsNotEmpty({ message: 'Уровень обязателен' })
  level: Level;

  @IsArray()
  @IsEnum(TechStack, {
    each: true,
    message: 'Некорректная технология',
  })
  @IsNotEmpty({ message: 'Выберите хотя бы одну технологию' })
  techStack: TechStack[];

  @IsNumber()
  @Min(1, { message: 'Минимальное количество - 1' })
  @Max(20, { message: 'Максимальное количество - 20' })
  count: number;

  @IsString()
  @IsOptional()
  requirements?: string;
}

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

  @IsEnum(Area, {
    message: 'Уровень должен быть одним из  Area',
  })
  area: Area;

  @IsNotEmpty({ message: 'Выберите хотя бы одну роль' })
  @ValidateNested({ each: true })
  @Type(() => RoleDto)
  requiredRoles: RoleDto[];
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
