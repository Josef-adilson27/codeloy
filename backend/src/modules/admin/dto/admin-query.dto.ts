import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { ProjectStatus, UserLevel, UserRole } from '@prisma/client';
import { RemoveDuplicateWords } from '../../utils/dto.utils';

export class GetAdminUsersDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number = 10;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  search?: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @IsOptional()
  @IsIn(['ALL', 'ACTIVE', 'BLOCKED'])
  status?: 'ALL' | 'ACTIVE' | 'BLOCKED' = 'ALL';

  @RemoveDuplicateWords(',', { emptyAsUndefined: true })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tech?: string[];

  @IsOptional()
  @IsIn(['joinedAt', 'rating', 'name', 'completedProjectsCount'])
  sortBy?: 'joinedAt' | 'rating' | 'name' | 'completedProjectsCount' = 'joinedAt';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc' = 'desc';
}

export class GetAdminProjectsDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number = 10;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  search?: string;

  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;

  @RemoveDuplicateWords(',', { emptyAsUndefined: true })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tech?: string[];

  @IsOptional()
  @IsIn(['createdAt', 'rating', 'progress', 'name'])
  sortBy?: 'createdAt' | 'rating' | 'progress' | 'name' = 'createdAt';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc' = 'desc';
}

export class GetAdminVacanciesDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number = 10;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  search?: string;

  @IsOptional()
  @IsEnum(UserLevel)
  level?: UserLevel;

  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  @IsBoolean()
  onlyOpen?: boolean;

  @IsOptional()
  @IsIn(['createdAt', 'count'])
  sortBy?: 'createdAt' | 'count' = 'createdAt';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc' = 'desc';
}

export class UpdateAdminUserRoleDto {
  @IsEnum(UserRole)
  role: UserRole;
}

export class UpdateAdminProjectStatusDto {
  @IsEnum(ProjectStatus)
  status: ProjectStatus;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  pauseReason?: string;
}
