import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePersonalProjectDto } from './dto/create-personal-project.dto';
import { UpdatePersonalProjectDto } from './dto/update-personal-project.dto';

const PUBLIC_USER_SELECT = {
  id: true,
  name: true,
  avatar: true,
  role: true,
  specialization: true,
} as const;

@Injectable()
export class PersonalProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  private mapProject(project: any) {
    return {
      id: project.id,
      userId: project.userId,
      name: project.name,
      description: project.description ?? '',
      markdownContent: project.markdownContent ?? '',
      adrContent: project.adrContent ?? '',
      techStack: Array.isArray(project.techStack) ? project.techStack : [],
      githubUrl: project.githubUrl ?? null,
      liveUrl: project.liveUrl ?? null,
      user: project.user
        ? {
            id: project.user.id,
            name: project.user.name ?? 'Участник',
            avatar: project.user.avatar ?? null,
            role: project.user.role ?? 'DEVELOPER',
            specialization: project.user.specialization ?? null,
          }
        : undefined,
      createdAt:
        project.createdAt instanceof Date
          ? project.createdAt.toISOString()
          : String(project.createdAt),
      updatedAt:
        project.updatedAt instanceof Date
          ? project.updatedAt.toISOString()
          : String(project.updatedAt),
    };
  }

  async findByUser(userId: string) {
    const projects = await this.prisma.personalProject.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { user: { select: PUBLIC_USER_SELECT } },
    });

    return projects.map((project) => this.mapProject(project));
  }

  async findById(id: string) {
    const project = await this.prisma.personalProject.findUnique({
      where: { id },
      include: { user: { select: PUBLIC_USER_SELECT } },
    });

    if (!project) {
      throw new NotFoundException('Личный проект не найден');
    }

    return this.mapProject(project);
  }

  async create(userId: string, dto: CreatePersonalProjectDto) {
    const project = await this.prisma.personalProject.create({
      data: {
        userId,
        name: dto.name,
        description: dto.description,
        markdownContent: dto.markdownContent ?? '',
        adrContent: dto.adrContent ?? '',
        techStack: dto.techStack ?? [],
        githubUrl: dto.githubUrl ?? null,
        liveUrl: dto.liveUrl ?? null,
      },
      include: { user: { select: PUBLIC_USER_SELECT } },
    });

    return this.mapProject(project);
  }

  async update(
    id: string,
    userId: string,
    userRole: string,
    dto: UpdatePersonalProjectDto,
  ) {
    const existing = await this.prisma.personalProject.findUnique({
      where: { id },
      select: { id: true, userId: true },
    });

    if (!existing) {
      throw new NotFoundException('Личный проект не найден');
    }

    if (existing.userId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException(
        'У вас нет прав для редактирования этого проекта',
      );
    }

    const updated = await this.prisma.personalProject.update({
      where: { id },
      data: {
        ...(dto.name !== undefined ? { name: dto.name } : {}),
        ...(dto.description !== undefined ? { description: dto.description } : {}),
        ...(dto.markdownContent !== undefined
          ? { markdownContent: dto.markdownContent }
          : {}),
        ...(dto.adrContent !== undefined ? { adrContent: dto.adrContent } : {}),
        ...(dto.techStack !== undefined ? { techStack: dto.techStack } : {}),
        ...(dto.githubUrl !== undefined ? { githubUrl: dto.githubUrl } : {}),
        ...(dto.liveUrl !== undefined ? { liveUrl: dto.liveUrl } : {}),
      },
      include: { user: { select: PUBLIC_USER_SELECT } },
    });

    return this.mapProject(updated);
  }

  async remove(id: string, userId: string, userRole: string) {
    const existing = await this.prisma.personalProject.findUnique({
      where: { id },
      select: { id: true, userId: true },
    });

    if (!existing) {
      throw new NotFoundException('Личный проект не найден');
    }

    if (existing.userId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException(
        'У вас нет прав для удаления этого проекта',
      );
    }

    await this.prisma.personalProject.delete({ where: { id } });

    return { success: true, id };
  }
}
