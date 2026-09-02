// dtos/user-update.dto.ts
import {
  IsOptional,
  IsString,
  IsEmail,
  IsUrl,
  IsInt,
  Min,
  Max,
  IsIn,
  MaxLength,
  IsObject,
  ArrayMinSize,
  IsArray,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { UserLevel, UserRole } from '@prisma/client';

export class UserUpdateDto {
  @IsOptional()
  @IsString()
  @MaxLength(50, { message: 'Имя не должно превышать 50 символов' })
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Введите корректный email' })
  email?: string;

  @IsOptional()
  @IsString({ message: 'URL должен быть строкой' })
  github?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Введите корректный URL' })
  avatar?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Биография не должна превышать 500 символов' })
  bio?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Локация не должна превышать 100 символов' })
  location?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Опыт должен быть целым числом' })
  @Min(0, { message: 'Опыт не может быть отрицательным' })
  @Max(50, { message: 'Опыт не может превышать 50 лет' })
  experience?: number;

  @StringToArrayWithCapitalize()
  @IsOptional()
  @IsArray({ message: 'Технологии должны быть массивом' })
  @IsString({ each: true, message: 'Каждая технология должна быть строкой' })
  techStack?: string[];

  @IsOptional()
  @IsIn(Object.values(UserLevel), {
    message:
      'Уровень должен быть одним из: JUNIOR, MIDDLE, SENIOR, LEAD, ARCHTECT',
  })
  level?: UserLevel;

  @IsOptional()
  @IsIn(Object.values(UserRole), {
    message: 'Роль должен быть одним из: DEVELOPER, TEAMLEAD, MENTOR',
  })
  role?: UserRole;

  @IsOptional()
  @IsString()
  myWebSite: string;

  @StringToArrayWithCapitalize()
  @IsOptional()
  @IsArray({ message: 'языки должны быть массивом' })
  @IsString({ each: true, message: 'Каждый язык должны быть строкой' })
  languages?: string[];

  @IsOptional()
  @IsString()
  age: string;

  @IsOptional()
  @IsString()
  specialization: string;

  // ============ ВЛОЖЕННЫЕ ОБЪЕКТЫ ============

  @IsOptional()
  @IsObject({ message: 'Образование должно быть объектом' })
  education?: any;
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
