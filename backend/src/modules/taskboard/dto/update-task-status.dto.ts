// taskboard/dto/update-task-status.dto.ts
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateTaskStatusDto {
  @IsEnum(['BACKLOG', 'TODO', 'IN_PROGRESS', 'REVIEW', 'COMPLETED', 'OVERDUE', 'DEFERRED'])
  status: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  comment?: string;
}