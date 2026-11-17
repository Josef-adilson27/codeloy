// personal-projects/dto/update-personal-project.dto.ts
import { PartialType } from '@nestjs/swagger';
import { CreatePersonalProjectDto } from './create-personal-project.dto';


export class UpdatePersonalProjectDto extends PartialType(CreatePersonalProjectDto) {}