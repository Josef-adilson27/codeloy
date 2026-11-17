// personal-projects/dto/create-personal-project.dto.ts
import { IsString, IsUrl, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePersonalProjectDto {

  @IsString()
  @IsNotEmpty({ message: 'Название обязательно' })
  @MaxLength(100, { message: 'Не более 100 символов' })
  name: string;


  @IsUrl({}, { message: 'Неверный URL' })
  @IsNotEmpty({ message: 'Ссылка на проект обязательна' })
  url: string;


  @IsUrl({}, { message: 'Неверный GitHub URL' })
  @IsNotEmpty({ message: 'Ссылка на GitHub обязательна' })
  githubUrl: string;


  @IsOptional()
  @IsString()
  @MaxLength(500, { message: 'Не более 500 символов' })
  description?: string;
}