// project-bounty/dto/create-bounty.dto.ts
import { IsString, IsArray, MinLength, MaxLength, IsNotEmpty } from 'class-validator';

export class CreateProjectVouteDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(5, { message: 'Название должно содержать минимум 5 символов' })
  @MaxLength(100, { message: 'Название не должно превышать 100 символов' })
  title: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(20, { message: 'Описание должно содержать минимум 20 символов' })
  @MaxLength(2000, { message: 'Описание не должно превышать 2000 символов' })
  description: string;

  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ message: 'Укажите хотя бы одну технологию' })
  techStack: string[];
}