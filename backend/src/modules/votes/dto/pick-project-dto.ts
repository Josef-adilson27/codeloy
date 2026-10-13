
import { IsString, IsUUID } from 'class-validator';

export class PickProjectVouteDto {
  @IsString()
  @IsUUID()
  teamId: string;
}
