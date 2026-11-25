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
import { PersonalProjectsService } from './personal-projects.service';
import { JwtAuthGuard } from '../../auth/guards/jwtAuthGuard';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { type UserJwtType } from '../../auth/user.types.ts/user.types';
import { PersonalProjectResponseDto } from './dto/personal-project-response.dto';
import { CreatePersonalProjectDto } from './dto/create-personal-project.dto';
import { UpdatePersonalProjectDto } from './dto/update-personal-project.dto';

@Controller('personal-project')
@UseGuards(JwtAuthGuard)
export class PersonalProjectsController {
  constructor(
    private readonly personalProjectsService: PersonalProjectsService,
  ) {}
  @Get()
  @HttpCode(HttpStatus.OK)
  async getPersonalProject(
    @CurrentUser() user: UserJwtType,
  ): Promise<PersonalProjectResponseDto[]> {
    return this.personalProjectsService.getAll(user.id);
  }

  @Get('user/:userId')
  @HttpCode(HttpStatus.OK)
  async getUserPersonalProjects(
    @Param('userId') userId: string,
  ): Promise<PersonalProjectResponseDto[]> {
    return this.personalProjectsService.getAll(userId);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getById(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ): Promise<PersonalProjectResponseDto> {
    return this.personalProjectsService.getById(id, user.id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @CurrentUser() user: UserJwtType,
    @Body() dto: CreatePersonalProjectDto,
  ): Promise<PersonalProjectResponseDto> {
    return this.personalProjectsService.create(user.id, dto);
  }
  
  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
    @Body() dto: UpdatePersonalProjectDto,
  ): Promise<PersonalProjectResponseDto> {
    return this.personalProjectsService.update(id, user.id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(
    @Param('id') id: string,
    @CurrentUser() user: UserJwtType,
  ): Promise<{ success: boolean }> {
    return this.personalProjectsService.delete(id, user.id);
  }

}