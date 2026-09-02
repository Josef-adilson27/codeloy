import { PartialType } from '@nestjs/swagger';
import { CreateJoinInvitigDto } from './create-join-invitig.dto';

export class UpdateJoinInvitigDto extends PartialType(CreateJoinInvitigDto) {}
