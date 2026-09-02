import { PartialType } from '@nestjs/swagger';
import { CreateProjectVouteDto } from './create-vote.dto';

export class UpdateProjectVouteDto extends PartialType(CreateProjectVouteDto) {}


