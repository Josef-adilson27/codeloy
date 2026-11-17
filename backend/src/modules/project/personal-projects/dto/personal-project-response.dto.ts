// personal-projects/dto/personal-project-response.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PersonalProjectResponseDto {
  id: string;

  name: string;

  url: string;

  githubUrl: string;

  description: string | null;

  createdAt: string;

  updatedAt: string;
}
