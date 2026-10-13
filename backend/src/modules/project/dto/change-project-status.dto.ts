import { ProjectStatus } from '@prisma/client';
import { IsString, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';

export class ChangeProjectStatusDto {

  @IsString()
  @IsNotEmpty()
  projectId: string;

  @IsEnum(ProjectStatus)
  @IsNotEmpty()
  status: ProjectStatus;

  @IsOptional()
  @IsString()
  pauseReason?: string;
}