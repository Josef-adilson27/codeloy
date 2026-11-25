import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';

export class RateIdeaDto {
  @Type(() => Number)
  @IsInt({ message: 'Оценка должна быть целым числом' })
  @Min(1, { message: 'Минимальная оценка — 1 звезда' })
  @Max(5, { message: 'Максимальная оценка — 5 звёзд' })
  value: number;
}
