import { Controller } from '@nestjs/common';
import { TaskboardService } from './taskboard.service';

@Controller('taskboard')
export class TaskboardController {
  constructor(private readonly taskboardService: TaskboardService) {}
}
