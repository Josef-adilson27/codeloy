import { UserLevel } from '@prisma/client';
import { Transform, Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { RemoveDuplicateWords } from '../../utils/dto.utils';

export class ProjectReqiuredRoleDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Название позиции обязательно' })
  position: string;

  @IsEnum(UserLevel)
  @IsNotEmpty({ message: 'Уровень обязателен' })
  level: UserLevel;

  @RemoveDuplicateWords()
  @IsArray({ message: 'Технологии должны быть массивом' })
  @IsString({ each: true })
  @ArrayMinSize(1, { message: 'Выберите хотя бы одну технологию' })
  techStack: string[];

  @Type(() => Number)
  @IsNumber()
  @Min(1, { message: 'Минимальное количество - 1' })
  @Max(20, { message: 'Максимальное количество - 20' })
  count: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  filledCount?: number;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsOptional()
  @MaxLength(500, { message: 'Требования не должны превышать 500 символов' })
  requirements?: string;
}