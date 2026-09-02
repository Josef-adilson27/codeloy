// dto/filter-users.dto.ts
import {
  IsOptional,
  IsString,
  IsNumber,
  IsEnum,
  IsArray,
  Min,
  Max,
  IsIn,
} from 'class-validator';
import { Type } from 'class-transformer';
import { UserLevel, UserRole } from '@prisma/client';


export class UserFiltersDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(5)
  @Type(() => Number)
  rating?: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tech?: string[];
   
  @IsOptional()
  @IsIn(['DEVELOPER', 'TEAMLEAD', 'MENTOR', 'ADMIN'])
  role?: UserRole;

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
