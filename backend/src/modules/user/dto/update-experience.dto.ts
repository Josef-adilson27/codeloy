import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { RemoveDuplicateWords } from '../../utils/dto.utils';

const emptyToNull = () =>
  Transform(({ value }) => {
    if (value === undefined) return undefined;
    if (value === null) return null;
    if (typeof value !== 'string') return value;
    const trimmed = value.trim();
    return trimmed.length === 0 ? null : trimmed;
  });

export class UpdateExperienceDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString()
  @MinLength(1, { message: 'Название компании обязательно' })
  @MaxLength(100, { message: 'Название не должно превышать 100 символов' })
  companyName?: string;

  @emptyToNull()
  @IsOptional()
  @ValidateIf((_o, value) => value !== undefined && value !== null)
  @IsUrl({}, { message: 'Неверный URL логотипа' })
  companyLogo?: string | null;

  @emptyToNull()
  @IsOptional()
  @ValidateIf((_o, value) => value !== undefined && value !== null)
  @IsUrl({}, { message: 'Неверный URL сайта' })
  companyUrl?: string | null;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString()
  @MinLength(1, { message: 'Должность обязательна' })
  @MaxLength(100, { message: 'Должность не должна превышать 100 символов' })
  position?: string;

  @emptyToNull()
  @IsOptional()
  @ValidateIf((_o, value) => value !== undefined && value !== null)
  @IsString()
  @MaxLength(100)
  location?: string | null;

  @IsOptional()
  @IsDateString({}, { message: 'Неверный формат даты начала' })
  startDate?: string;

  @emptyToNull()
  @IsOptional()
  @ValidateIf((_o, value) => value !== undefined && value !== null)
  @IsDateString({}, { message: 'Неверный формат даты окончания' })
  endDate?: string | null;

  @IsOptional()
  @IsBoolean()
  isCurrent?: boolean;

  @emptyToNull()
  @IsOptional()
  @ValidateIf((_o, value) => value !== undefined && value !== null)
  @IsString()
  @MaxLength(2000, { message: 'Описание не должно превышать 2000 символов' })
  description?: string | null;

  @RemoveDuplicateWords()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20, { message: 'Не более 20 технологий' })
  techStack?: string[];
}
