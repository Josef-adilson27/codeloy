import { UserLevel } from '@prisma/client';
import {
  IsString,
  IsNotEmpty,
  IsArray,
  IsOptional,
  Min,
  Max,
  IsEnum,
  IsNumber,
} from 'class-validator';


export class ProjectReqiuredRoleDto {
  @IsString()
  @IsNotEmpty({ message: 'Название позиции обязательно' })
  position: string;

  @IsEnum(UserLevel)
  @IsNotEmpty({ message: 'Уровень обязателен' })
  level: UserLevel;

  @IsArray()
  @IsNotEmpty({ message: 'Выберите хотя бы одну технологию' })
  techStack: string[];

  @IsNumber()
  @Min(1, { message: 'Минимальное количество - 1' })
  @Max(20, { message: 'Максимальное количество - 20' })
  count: number;

  @IsNumber()
  filledCount: number;

  @IsString()
  @IsOptional()
  requirements?: string;
}