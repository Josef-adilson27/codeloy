// user-experience/dto/create-experience.dto.ts
import {
  IsString,
  IsOptional,
  IsUrl,
  IsArray,
  IsBoolean,
  IsDateString,
  MinLength,
  MaxLength,
  ArrayMaxSize,
} from 'class-validator';

export class CreateExperienceDto {
  @IsString()
  @MinLength(1, { message: 'Название компании обязательно' })
  @MaxLength(100, { message: 'Название не должно превышать 100 символов' })
  companyName: string;

  @IsOptional()
  @IsUrl({}, { message: 'Неверный URL логотипа' })
  companyLogo?: string;

  @IsOptional()
  @IsUrl({}, { message: 'Неверный URL сайта' })
  companyUrl?: string;

  @IsString()
  @MinLength(1, { message: 'Должность обязательна' })
  @MaxLength(100, { message: 'Должность не должна превышать 100 символов' })
  position: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  location?: string;

  @IsDateString({}, { message: 'Неверный формат даты начала' })
  startDate: string;

  @IsOptional()
  @IsDateString({}, { message: 'Неверный формат даты окончания' })
  endDate?: string;

  @IsOptional()
  @IsBoolean()
  isCurrent?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20, { message: 'Не более 20 технологий' })
  techStack?: string[];
}