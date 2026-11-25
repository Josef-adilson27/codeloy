import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

const emptyStringToUndefined = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
};

export class CreateIdeaDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Название должно быть строкой' })
  @MinLength(2, { message: 'Название должно содержать минимум 2 символа' })
  @MaxLength(120, { message: 'Название не должно превышать 120 символов' })
  title: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Описание должно быть строкой' })
  @MinLength(10, { message: 'Описание должно содержать минимум 10 символов' })
  @MaxLength(5000, { message: 'Описание не должно превышать 5000 символов' })
  description: string;

  @Transform(emptyStringToUndefined)
  @IsOptional()
  @IsUrl(
    { require_protocol: true },
    { message: 'Введите корректный GitHub URL (начинается с http:// или https://)' },
  )
  @MaxLength(500)
  githubUrl?: string;

  @Transform(emptyStringToUndefined)
  @IsOptional()
  @IsUrl(
    { require_protocol: true },
    { message: 'Введите корректный Live URL (начинается с http:// или https://)' },
  )
  @MaxLength(500)
  liveUrl?: string;

  @Transform(emptyStringToUndefined)
  @IsOptional()
  @IsUrl(
    { require_protocol: true },
    { message: 'Введите корректный URL изображения (начинается с http:// или https://)' },
  )
  @MaxLength(500)
  imageUrl?: string;

  @Transform(emptyStringToUndefined)
  @IsOptional()
  @IsString({ message: 'Категория должна быть строкой' })
  @MaxLength(50, { message: 'Категория не должна превышать 50 символов' })
  category?: string;

  @Transform(({ value }) => {
    if (!Array.isArray(value)) return [];
    return Array.from(
      new Set(
        value
          .map((item) => (typeof item === 'string' ? item.trim() : ''))
          .filter(Boolean),
      ),
    );
  })
  @IsOptional()
  @IsArray({ message: 'Технологии должны быть массивом' })
  @ArrayMaxSize(15, { message: 'Можно указать не более 15 технологий' })
  @IsString({ each: true, message: 'Каждая технология должна быть строкой' })
  techStack?: string[];
}
