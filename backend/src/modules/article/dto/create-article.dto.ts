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
} from 'class-validator';

const emptyStringToUndefined = ({ value }: { value: unknown }) => {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
};

export class CreateArticleDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Заголовок должен быть строкой' })
  @MinLength(3, { message: 'Заголовок должен содержать минимум 3 символа' })
  @MaxLength(160, { message: 'Заголовок не должен превышать 160 символов' })
  title: string;

  @Transform(emptyStringToUndefined)
  @IsOptional()
  @IsString({ message: 'Анонс должен быть строкой' })
  @MaxLength(400, { message: 'Анонс не должен превышать 400 символов' })
  description?: string;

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
  @IsArray({ message: 'Теги должны быть массивом' })
  @ArrayMaxSize(10, { message: 'Можно указать не более 10 тегов' })
  @IsString({ each: true, message: 'Каждый тег должен быть строкой' })
  tags?: string[];

  @Transform(emptyStringToUndefined)
  @IsOptional()
  @IsUrl(
    { protocols: ['http', 'https'], require_protocol: true, require_tld: false },
    {
      message:
        'Введите корректный URL обложки (начинается с http:// или https://)',
    },
  )
  @MaxLength(500)
  coverUrl?: string;

  @IsOptional()
  @IsBoolean({ message: 'Статус публикации должен быть логическим значением' })
  isPublished?: boolean;
}
