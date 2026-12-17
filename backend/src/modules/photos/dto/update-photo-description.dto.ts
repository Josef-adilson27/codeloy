import { Transform } from 'class-transformer';
import { IsString, MaxLength } from 'class-validator';

export class UpdatePhotoDescriptionDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Описание должно быть строкой' })
  @MaxLength(500, { message: 'Описание не должно превышать 500 символов' })
  description: string;
}
