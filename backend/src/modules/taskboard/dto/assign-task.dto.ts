import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class AssignTaskDto {
  @IsOptional()
  @IsString()
  taskId?: string;

  @IsString()
  @IsNotEmpty({ message: 'Необходимо указать исполнителя' })
  assigneeUserId: string;
}
