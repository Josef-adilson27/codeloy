import { Module } from '@nestjs/common';
import { PersonalProjectsService } from './personal-projects.service';
import { PersonalProjectsController } from './personal-projects.controller';

@Module({
  controllers: [PersonalProjectsController],
  providers: [PersonalProjectsService],
})
export class PersonalProjectsModule {}
