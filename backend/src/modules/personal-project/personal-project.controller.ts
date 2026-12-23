import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwtAuthGuard';
import { type UserJwtType } from '../auth/user.types.ts/user.types';
import { CreatePersonalProjectDto } from './dto/create-personal-project.dto';
import { UpdatePersonalProjectDto } from './dto/update-personal-project.dto';
import { PersonalProjectsService } from './personal-project.service';

@Controller('personal-projects')
@UseGuards(JwtAuthGuard, ThrottlerGuard)
export class PersonalProjectsController {
  constructor(
    private readonly personalProjectsService: PersonalProjectsService,
  ) {}

  @Get('user/:userId')
  @HttpCode(HttpStatus.OK)
  async findByUser(@Param('userId') userId: string) {
    return this.personalProjectsService.findByUser(userId);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findById(@Param('id') id: string) {
    return this.personalProjectsService.findById(id);
  }

  @Post()
  @Throttle({ default: { limit: 15, ttl: 60000 } })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreatePersonalProjectDto,
  ) {
    return this.personalProjectsService.create(user.id, dto);
  }

  @Patch(':id')
  @Throttle({ default: { limit: 25, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdatePersonalProjectDto,
  ) {
    return this.personalProjectsService.update(id, user.id, user.role, dto);
  }

  @Delete(':id')
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  @HttpCode(HttpStatus.OK)
  async remove(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ) {
    return this.personalProjectsService.remove(id, user.id, user.role);
  }
}
