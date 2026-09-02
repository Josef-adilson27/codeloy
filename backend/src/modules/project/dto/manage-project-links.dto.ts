// dto/manage-project-links.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsUrl, IsIn, IsOptional } from 'class-validator';

export class ManageProjectLinksDto {

  @IsString()
  @IsNotEmpty({ message: 'ID проекта обязателен' })
  projectId: string;

  @IsString()
  @IsNotEmpty({ message: 'Название ссылки обязательно' })
  @IsOptional()
  name: string;

  @ApiProperty({
    description: 'URL ссылки',
    example: 'https://github.com/user/project',
    type: String,
  })

  @IsUrl({}, { message: 'Введите корректный URL' })
  @IsNotEmpty({ message: 'Ссылка обязательна' })
  @IsOptional()
  link: string;


}