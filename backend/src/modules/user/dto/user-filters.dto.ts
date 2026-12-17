// dto/filter-users.dto.ts
import {
  IsOptional,
  IsString,
  IsNumber,
  IsArray,
  Min,
  Max,
  IsIn,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { UserRole } from '@prisma/client';
import { RemoveDuplicateWords } from '../../utils/dto.utils';

export const USER_SORT_OPTIONS = ['rating', 'projects', 'experience'] as const;
export type UserSortBy = (typeof USER_SORT_OPTIONS)[number];

export const USER_LEVEL_FILTER_OPTIONS = [
  'JUNIOR',
  'MIDDLE',
  'SENIOR',
  'LEAD',
  'ARCHTECT',
] as const;
export type UserLevelFilter = (typeof USER_LEVEL_FILTER_OPTIONS)[number];

export const USER_SPECIALTY_OPTIONS = [
  'ALL',
  'FRONTEND',
  'BACKEND',
  'FULLSTACK',
  'MOBILE',
  'DEVOPS',
  'QA',
  'DESIGN',
  'DATA',
] as const;
export type UserSpecialtyFilter = (typeof USER_SPECIALTY_OPTIONS)[number];

export class UserFiltersDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() || undefined : value,
  )
  search?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(5)
  @Type(() => Number)
  rating?: number;

  @RemoveDuplicateWords(',', { emptyAsUndefined: true })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tech?: string[];

  @IsOptional()
  @IsIn(['DEVELOPER', 'TEAMLEAD', 'MENTOR', 'ADMIN'])
  role?: UserRole;

  @IsOptional()
  @IsIn(USER_LEVEL_FILTER_OPTIONS)
  level?: UserLevelFilter;

  @IsOptional()
  @IsIn(USER_SORT_OPTIONS)
  sortBy?: UserSortBy;

  @IsOptional()
  @IsIn(USER_SPECIALTY_OPTIONS)
  specialty?: UserSpecialtyFilter;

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
