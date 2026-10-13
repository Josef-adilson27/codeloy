// dto/create-rating.dto.ts
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  Max,
  IsOptional,
  ValidateNested,
  IsUUID,
  MaxLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

// ============================================
// КРИТЕРИИ ОЦЕНКИ
// ============================================

export class RatingCriteriaDto {
  @IsNumber({}, { message: 'Оценка должна быть числом' })
  @Min(0, { message: 'Оценка не может быть меньше 0' })
  @Max(5, { message: 'Оценка не может быть больше 5' })
  communication: number;

  @IsNumber({}, { message: 'Оценка должна быть числом' })
  @Min(0, { message: 'Оценка не может быть меньше 0' })
  @Max(5, { message: 'Оценка не может быть больше 5' })
  technical: number;

  @IsNumber({}, { message: 'Оценка должна быть числом' })
  @Min(0, { message: 'Оценка не может быть меньше 0' })
  @Max(5, { message: 'Оценка не может быть больше 5' })
  motivation: number;

  @IsNumber({}, { message: 'Оценка должна быть числом' })
  @Min(0, { message: 'Оценка не может быть меньше 0' })
  @Max(5, { message: 'Оценка не может быть больше 5' })
  learning: number;

  @IsNumber({}, { message: 'Оценка должна быть числом' })
  @Min(0, { message: 'Оценка не может быть меньше 0' })
  @Max(5, { message: 'Оценка не может быть больше 5' })
  independence: number;

  @IsNumber({}, { message: 'Оценка должна быть числом' })
  @Min(0, { message: 'Оценка не может быть меньше 0' })
  @Max(5, { message: 'Оценка не может быть больше 5' })
  responsibility: number;

  @IsNumber({}, { message: 'Оценка должна быть числом' })
  @Min(0, { message: 'Оценка не может быть меньше 0' })
  @Max(5, { message: 'Оценка не может быть больше 5' })
  teamwork: number;

  @IsNumber({}, { message: 'Оценка должна быть числом' })
  @Min(0, { message: 'Оценка не может быть меньше 0' })
  @Max(5, { message: 'Оценка не может быть больше 5' })
  problem_solving: number;
}

// ============================================
// ОСНОВНОЙ DTO ДЛЯ СОЗДАНИЯ ОЦЕНКИ
// ============================================

export class CreateRatingDto {
  @IsString()
  @IsNotEmpty({ message: 'ID пользователя обязательно' })
  @IsUUID(4, { message: 'Некорректный формат UUID' })
  userId: string;

  @IsString()
  @IsNotEmpty({ message: 'ID тимлида обязательно' })
  @IsUUID(4, { message: 'Некорректный формат UUID' })
  teamleadId: string;

  @IsString()
  @IsNotEmpty({ message: 'ID проекта обязательно' })
  @IsUUID(4, { message: 'Некорректный формат UUID' })
  projectId: string;

  @ValidateNested({ message: 'Критерии оценки должны быть объектом' })
  @Type(() => RatingCriteriaDto)
  criteria: RatingCriteriaDto;

  @IsOptional()
  @IsString()
  @MaxLength(1000, { message: 'Комментарий не должен превышать 1000 символов' })
  comment?: string;
}
