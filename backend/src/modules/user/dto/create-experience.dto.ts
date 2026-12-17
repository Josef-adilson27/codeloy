/// user-experience/dto/create-experience.dto.ts
import { Transform } from 'class-transformer';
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
  ValidateIf,
} from 'class-validator';
import { RemoveDuplicateWords } from '../../utils/dto.utils';

const emptyToUndefined = () =>
  Transform(({ value }) => {
    if (typeof value !== 'string') return value;
    const trimmed = value.trim();
    return trimmed.length === 0 ? undefined : trimmed;
  });

export class CreateExperienceDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1, { message: 'Название компании обязательно' })
  @MaxLength(100, { message: 'Название не должно превышать 100 символов' })
  companyName: string;

  @emptyToUndefined()
  @IsOptional()
  @ValidateIf((_o, value) => value !== undefined && value !== null)
  @IsUrl({}, { message: 'Неверный URL логотипа' })
  companyLogo?: string;

  @emptyToUndefined()
  @IsOptional()
  @ValidateIf((_o, value) => value !== undefined && value !== null)
  @IsUrl({}, { message: 'Неверный URL сайта' })
  companyUrl?: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1, { message: 'Должность обязательна' })
  @MaxLength(100, { message: 'Должность не должна превышать 100 символов' })
  position: string;

  @emptyToUndefined()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  location?: string;

  @IsDateString({}, { message: 'Неверный формат даты начала' })
  startDate: string;

  @emptyToUndefined()
  @IsOptional()
  @ValidateIf((_o, value) => value !== undefined && value !== null)
  @IsDateString({}, { message: 'Неверный формат даты окончания' })
  endDate?: string;

  @IsOptional()
  @IsBoolean()
  isCurrent?: boolean;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Описание не должно превышать 2000 символов' })
  description?: string;

  @RemoveDuplicateWords()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20, { message: 'Не более 20 технологий' })
  techStack?: string[];
}