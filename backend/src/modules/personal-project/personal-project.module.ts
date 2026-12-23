import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PersonalProjectsController } from './personal-project.controller';
import { PersonalProjectsService } from './personal-project.service';

@Module({
  imports: [PrismaModule],
  controllers: [PersonalProjectsController],
  providers: [PersonalProjectsService],
  exports: [PersonalProjectsService],
})
export class PersonalProjectsModule {}
