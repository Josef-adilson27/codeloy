import {  TaskPriority, TaskStatus,  } from '@prisma/client';
import { Transform } from 'class-transformer';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsDateString,
  IsNumber,
  Min,
  Max,
  IsUUID,
  IsArray,
  MinLength,
  MaxLength,
  ArrayMinSize,
} from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(100)
  title: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  @MaxLength(500, { message: 'Описание не должно превышать 500 символов' })
  description: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsOptional()
  @IsEnum(TaskPriority)
  priority?: TaskPriority;


  @IsOptional()
   @IsString()
  area?: string;

  @IsOptional()
  assigneeId?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;




}

