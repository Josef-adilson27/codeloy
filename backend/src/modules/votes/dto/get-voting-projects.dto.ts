import {
  IsOptional,
  IsInt,
  Min,
  Max,
  IsString,
  IsEnum,
  IsArray,
  IsIn,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { StringToArrayWithCapitalize } from '../../utils/dto.utils';

export enum VotingProjectStatusEnum {
  OPEN_FOR_TEAMLEAD = 'OPEN_FOR_TEAMLEAD',
  PICKED_BY_TEAMLEAD = 'PICKED_BY_TEAMLEAD',
  LAUNCHED = 'LAUNCHED',
  ARCHIVED = 'ARCHIVED',
}

export class GetVotingProjectsDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;

  @IsOptional()
  @IsEnum(VotingProjectStatusEnum, { each: true })
  status?: VotingProjectStatusEnum;

  @StringToArrayWithCapitalize()
  @IsArray({ message: 'Технологии должны быть массивом' })
  @IsString({ each: true, message: 'Каждая технология должна быть строкой' })
  @IsOptional()
  techStack?: string[];

  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() ? value.trim() : undefined,
  )
  @IsString()
  search?: string;

  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() ? value.trim() : undefined,
  )
  @IsString()
  initiatorId?: string;

  @IsOptional()
  @IsIn(['votes', 'createdAt', 'updatedAt', 'name'])
  sortBy?: string = 'votes';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc' = 'desc';
}
