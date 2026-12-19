import { RetrospectiveCategory } from '@prisma/client';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateRetroItemDto {
  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'weekStart должен быть в формате YYYY-MM-DD',
  })
  weekStart: string;

  @IsEnum(RetrospectiveCategory, {
    message: 'Категория должна быть WENT_WELL, WILL_BE_GOOD или NEXT_STEPS',
  })
  category: RetrospectiveCategory;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Текст заметки не может быть пустым' })
  @MinLength(2, { message: 'Минимум 2 символа' })
  @MaxLength(600, { message: 'Максимум 600 символов' })
  content: string;
}

export class UpdateRetroItemDto {
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Текст заметки не может быть пустым' })
  @MinLength(2, { message: 'Минимум 2 символа' })
  @MaxLength(600, { message: 'Максимум 600 символов' })
  content?: string;

  @IsOptional()
  @IsEnum(RetrospectiveCategory)
  category?: RetrospectiveCategory;

  @IsOptional()
  @IsBoolean()
  isResolved?: boolean;
}