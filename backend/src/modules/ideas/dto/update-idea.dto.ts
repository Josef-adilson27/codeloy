import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { RemoveDuplicateWords } from '../../utils/dto.utils';

const emptyStringToNull = ({ value }: { value: unknown }) => {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  return trimmed.length === 0 ? null : trimmed;
};

export class UpdateIdeaDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString({ message: 'Название должно быть строкой' })
  @MinLength(2, { message: 'Название должно содержать минимум 2 символа' })
  @MaxLength(120, { message: 'Название не должно превышать 120 символов' })
  title?: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString({ message: 'Описание должно быть строкой' })
  @MinLength(10, { message: 'Описание должно содержать минимум 10 символов' })
  @MaxLength(500, { message: 'Описание не должно превышать 500 символов' })
  description?: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString({ message: 'Markdown-контент должен быть строкой' })
  @MaxLength(50000, {
    message: 'Markdown-контент не должен превышать 50 000 символов',
  })
  markdownContent?: string;

  @Transform(emptyStringToNull)
  @IsOptional()
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @IsUrl(
    { protocols: ['http', 'https'], require_protocol: true, require_tld: false },
    { message: 'Введите корректный GitHub URL (начинается с http:// или https://)' },
  )
  @MaxLength(500)
  githubUrl?: string | null;

  @Transform(emptyStringToNull)
  @IsOptional()
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @IsUrl(
    { protocols: ['http', 'https'], require_protocol: true, require_tld: false },
    { message: 'Введите корректный Live URL (начинается с http:// или https://)' },
  )
  @MaxLength(500)
  liveUrl?: string | null;

  @Transform(emptyStringToNull)
  @IsOptional()
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @IsString({ message: 'Категория должна быть строкой' })
  @MaxLength(50, { message: 'Категория не должна превышать 50 символов' })
  category?: string | null;

  @RemoveDuplicateWords()
  @IsOptional()
  @IsArray({ message: 'Технологии должны быть массивом' })
  @ArrayMaxSize(15, { message: 'Можно указать не более 15 технологий' })
  @IsString({ each: true, message: 'Каждая технология должна быть строкой' })
  techStack?: string[];
}