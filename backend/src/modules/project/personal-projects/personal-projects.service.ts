import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { PersonalProjectResponseDto } from './dto/personal-project-response.dto';
import { CreatePersonalProjectDto } from './dto/create-personal-project.dto';
import { UpdatePersonalProjectDto } from './dto/update-personal-project.dto';

@Injectable()
export class PersonalProjectsService {
  constructor(private prisma: PrismaService) {}

  async getAll(userId: string): Promise<PersonalProjectResponseDto[]> {
    const projects = await this.prisma.personalProject.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    return projects.map((p) => this.toDto(p));
  }

  async getById(
    id: string,
    userId: string,
  ): Promise<PersonalProjectResponseDto> {
    const project = await this.prisma.personalProject.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Проект не найден');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('Нет доступа к этому проекту');
    }

    return this.toDto(project);
  }

  async create(
    userId: string,
    dto: CreatePersonalProjectDto,
  ): Promise<PersonalProjectResponseDto> {
    const project = await this.prisma.personalProject.create({
      data: {
        userId,
        name: dto.name,
        url: dto.url,
        githubUrl: dto.githubUrl,
        description: dto.description || null,
      },
    });

    return this.toDto(project);
  }

  async update(
    id: string,
    userId: string,
    dto: UpdatePersonalProjectDto,
  ): Promise<PersonalProjectResponseDto> {
    const project = await this.prisma.personalProject.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Проект не найден');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('Нет доступа к этому проекту');
    }

    const updated = await this.prisma.personalProject.update({
      where: { id },
      data: {
        name: dto.name,
        url: dto.url,
        githubUrl: dto.githubUrl,
        description: dto.description,
      },
    });

    return this.toDto(updated);
  }

  async delete(id: string, userId: string): Promise<{ success: boolean }> {
    const project = await this.prisma.personalProject.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException('Проект не найден');
    }

    if (project.userId !== userId) {
      throw new ForbiddenException('Нет доступа к этому проекту');
    }

    await this.prisma.personalProject.delete({ where: { id } });

    return { success: true };
  }

  private toDto(project: {
    id: string;
    name: string;
    url: string;
    githubUrl: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
  }): PersonalProjectResponseDto {
    return {
      id: project.id,
      name: project.name,
      url: project.url,
      githubUrl: project.githubUrl,
      description: project.description,
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    };
  }
}
