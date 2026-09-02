// dto/filter-projects.dto.ts
import {
  IsOptional,
  IsString,
  Min,
  Max,
  IsArray,
  IsEnum,
  IsNumber,
  IsIn,
  IsUUID,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { ProjectLevel, ProjectStatus } from '@prisma/client';

export class FilterProjectsDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @Min(0, { message: 'Рейтинг не может быть меньше 0' })
  @Max(5, { message: 'Рейтинг не может быть больше 5' })
  @Type(() => Number)
  @IsNumber()
  rating?: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Transform(({ value }) => {
    if (typeof value === 'string') return [value];
    if (!value) return undefined;
    return value;
  })
  tech?: string[];

  @IsOptional()
  @IsEnum(ProjectStatus, {
    message: 'Статус должен быть одним из: ACTIVE, PAUSED, COMPLETED, ARCHIVED',
  })
  projectStatus?: ProjectStatus;

  @IsOptional()
  @IsEnum(ProjectLevel, {
    message: 'Уровень должен быть одним из: JUNIOR, MIDDLE, SENIOR',
  })
  level?: ProjectLevel;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  page?: number = 1;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  @Type(() => Number)
  limit?: number = 10;
}
