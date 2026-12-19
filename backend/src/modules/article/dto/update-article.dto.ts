import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';

const emptyStringToNull = ({ value }: { value: unknown }) => {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  return trimmed.length === 0 ? null : trimmed;
};

export class UpdateArticleDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString({ message: 'Заголовок должен быть строкой' })
  @MinLength(3, { message: 'Заголовок должен содержать минимум 3 символа' })
  @MaxLength(160, { message: 'Заголовок не должен превышать 160 символов' })
  title?: string;

  @Transform(emptyStringToNull)
  @IsOptional()
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @IsString({ message: 'Описание должен быть строкой' })
  @MaxLength(400, { message: 'Описание не должно превышать 400 символов' })
  description?: string | null;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString({ message: 'Текст статьи должен быть строкой' })
  @MinLength(20, { message: 'Статья должна содержать минимум 20 символов' })
  @MaxLength(50000, {
    message: 'Текст статьи не должен превышать 50 000 символов',
  })
  content?: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsOptional()
  @IsString({ message: 'Markdown-контент статьи должен быть строкой' })
  @MinLength(20, { message: 'Статья должна содержать минимум 20 символов' })
  @MaxLength(50000, {
    message: 'Markdown-контент статьи не должен превышать 50 000 символов',
  })
  markdownContent?: string;

  @Transform(emptyStringToNull)
  @IsOptional()
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @IsString({ message: 'Категория должна быть строкой' })
  @MaxLength(50, { message: 'Категория не должна превышать 50 символов' })
  category?: string | null;

  @Transform(({ value }) => {
    if (value === undefined) return undefined;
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
  @IsArray({ message: 'Теги должны быть массивом' })
  @ArrayMaxSize(10, { message: 'Можно указать не более 10 тегов' })
  @IsString({ each: true, message: 'Каждый тег должен быть строкой' })
  tags?: string[];

  @Transform(emptyStringToNull)
  @IsOptional()
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @IsUrl(
    { protocols: ['http', 'https'], require_protocol: true, require_tld: false },
    {
      message:
        'Введите корректный URL обложки (начинается с http:// или https://)',
    },
  )
  @MaxLength(500)
  coverUrl?: string | null;

  @IsOptional()
  @IsBoolean({ message: 'Статус публикации должен быть логическим значением' })
  isPublished?: boolean;
}
