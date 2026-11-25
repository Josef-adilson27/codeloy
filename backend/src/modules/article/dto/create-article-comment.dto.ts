import { Transform } from 'class-transformer';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateArticleCommentDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Комментарий должен быть строкой' })
  @MinLength(1, { message: 'Комментарий не может быть пустым' })
  @MaxLength(2000, { message: 'Комментарий не должен превышать 2000 символов' })
  text: string;

  @IsOptional()
  @IsString()
  parentId?: string;
}

export class UpdateArticleCommentDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Комментарий должен быть строкой' })
  @MinLength(1, { message: 'Комментарий не может быть пустым' })
  @MaxLength(2000, { message: 'Комментарий не должен превышать 2000 символов' })
  text: string;
}
