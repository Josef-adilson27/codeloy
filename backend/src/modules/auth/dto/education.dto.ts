import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  MaxLength,
  IsUrl,
  IsOptional,
  IsBoolean,
  IsNotEmpty,
} from 'class-validator';

export class EducationDto {
  
  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'Название не должно превышать 200 символов' })
  institution: string;

  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'Специализация не должна превышать 200 символов' })
  specialization: string;

  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'Степень не должна превышать 100 символов' })
  degree: string;

  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'Направление не должно превышать 200 символов' })
  fieldOfStudy: string;

  @IsOptional()
  @IsString()
  startDate: string;

  @IsOptional()
  @IsString()
  endDate: string;

  @IsOptional()
  @IsBoolean({ message: 'isCurrent должно быть boolean' })
  isCurrent: boolean;

  @IsOptional()
  @IsBoolean({ message: 'graduated должно быть boolean' })
  graduated: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Описание не должно превышать 500 символов' })
  description?: string;

  @IsOptional()
  @IsString()
  @MaxLength(10, { message: 'Средний балл не должен превышать 10 символов' })
  grade?: string;
}
