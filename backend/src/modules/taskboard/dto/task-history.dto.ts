// dto/task-history-query.dto.ts
import { IsOptional, IsString, IsInt, Min, Max, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';

export enum TaskHistoryFieldEnum {
  STATUS = 'status',
  PRIORITY = 'priority',
  ASSIGNEE = 'assignee',
  TITLE = 'title',
  DESCRIPTION = 'description',
  DUE_DATE = 'dueDate',
  AREA = 'area',
  TYPE = 'type',
}

export class TaskHistoryQueryDto {
  @IsOptional()
  @IsEnum(TaskHistoryFieldEnum)
  fieldName?: TaskHistoryFieldEnum;

  @IsOptional()
  @IsString()
  changedBy?: string;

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
  limit?: number = 50;
}