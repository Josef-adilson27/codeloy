// project-bounty/dto/create-bounty.dto.ts
import { Transform } from 'class-transformer';
import {
  IsString,
  IsArray,
  MinLength,
  MaxLength,
  IsNotEmpty,
  IsOptional,
  ArrayMinSize,
} from 'class-validator';
import { StringToArrayWithCapitalize } from '../../utils/dto.utils';

export class CreateProjectVouteDto {
  @IsString()
  @MinLength(3, { message: 'Название должно содержать минимум 3 символа' })
  @MaxLength(100, { message: 'Название не должно превышать 100 символов' })
  name: string;

  @IsString()
  @MinLength(10, { message: 'Описание должно содержать минимум 10 символов' })
  @MaxLength(2000, { message: 'Описание не должно превышать 2000 символов' })
  description: string;

  @StringToArrayWithCapitalize()
  @IsArray({ message: 'Технологии должны быть массивом' })
  @IsString({ each: true, message: 'Каждая технология должна быть строкой' })
  @ArrayMinSize(1, { message: 'Укажите хотя бы одну технологию' })
  techStack: string[];
}

