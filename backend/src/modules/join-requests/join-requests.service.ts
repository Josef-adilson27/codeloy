import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { UserPosition, UserRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notification.service';
import { UserJwtType } from '../auth/user.types.ts/user.types';
import { JoinRequestResponseDto } from './dto/response-join-irequest.dto';

@Injectable()
export class JoinRequestsService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
  ) {}

  // ============================================
  // СОЗДАТЬ ЗАЯВКУ ОТ РАЗРАБОТЧИКА
  // ============================================
  async createRequestByDeveloper(
    user: UserJwtType,
    data: {
      projectId: string;
      position: UserPosition;
    },
  ) {
    return this.prisma.$transaction(async (tx) => {
      // ============================================
      // 1. Проверяем, существует ли проект
      // ============================================
      const project = await tx.project.findUnique({
        where: { id: data.projectId },
        select: {
          id: true,
          name: true,
          status: true,
          currentTeamCount: true,
          maxTeamCount: true,
          teamleadId: true,
          requiredRoles: true,
        },
      });

      if (!project) {
        throw new NotFoundException('Проект не найден');
      }

      const projectId = project.id;
      const projectName = project.name;
      const developerId = user.id;
      const developerName = user.name;
      const developerPosition = data.position;
      const developerLevel = user.level;

      // ============================================
      // 2. Проверяем, что проект активен
      // ============================================
      if (project.status !== 'ACTIVE') {
        throw new BadRequestException('Проект не активен');
      }

      // ============================================
      // 3. Проверяем, есть ли места
      // ============================================
      if (project.currentTeamCount >= project.maxTeamCount) {
        throw new BadRequestException('Проект уже заполнен');
      }

      // ============================================
      // 4. Проверяем, что пользователь не тимлид
      // ============================================
      if (project.teamleadId === developerId) {
        throw new BadRequestException(
          'Вы уже являетесь тимлидом этого проекта',
        );
      }

      // ============================================
      // 5. Проверяем, что пользователь уже не участник
      // ============================================
      const existingParticipant = await tx.projectParticipant.findUnique({
        where: {
          projectId_userId: {
            projectId: projectId,
            userId: developerId,
          },
        },
      });

      if (existingParticipant) {
        throw new BadRequestException('Вы уже участвуете в этом проекте');
      }

      // ============================================
      // 6. Проверяем доступность роли
      // ============================================
      const requiredRoles = project.requiredRoles as {
        id: string;
        position: string;
        level: string;
        techStack: string[];
        count: number;
        requirements: string;
      }[];

      const targetRole = requiredRoles.find(
        (r) => r.position === developerPosition && r.level === developerLevel,
      );

      if (!targetRole) {
        throw new BadRequestException(
          `Роль "${developerPosition}" (${developerLevel}) не требуется в этом проекте`,
        );
      }

      if (targetRole.count <= 0) {
        throw new BadRequestException(
          `Нет свободных мест на роль "${developerPosition}" (${developerLevel})`,
        );
      }

      // ============================================
      // 7. Проверяем, нет ли уже активной заявки
      // ============================================
      const existingPendingRequest = await tx.joinRequest.findFirst({
        where: {
          projectId: projectId,
          senderId: developerId,
          status: 'PENDING',
        },
      });

      if (existingPendingRequest) {
        throw new ConflictException('Вы уже подали заявку на этот проект');
      }

      // ============================================
      // 8. Если была отклоненная заявка — удаляем
      // ============================================
      const rejectedRequest = await tx.joinRequest.findFirst({
        where: {
          projectId: projectId,
          senderId: developerId,
          status: 'REJECTED',
        },
      });

      if (rejectedRequest) {
        await tx.joinRequest.delete({
          where: { id: rejectedRequest.id },
        });
      }

      // ============================================
      // 9. Создаем заявку
      // ============================================
      const joinRequest = await tx.joinRequest.create({
        data: {
          receiverId: project.teamleadId,
          senderId: developerId,
          senderDeveloperPosition: developerPosition,
          projectId: projectId,
          projectName: projectName,
          message: `${developerName} хочет присоединиться к проекту "${projectName}" на роль ${developerPosition} (${developerLevel})`,
          status: 'PENDING',
        },
        include: {
          sender: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
          receiver: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
          project: {
            select: {
              id: true,
              name: true,
              status: true,
            },
          },
        },
      });

      // ============================================
      // 10. Возвращаем результат
      // ============================================
      return {
        success: true,
        message: 'Заявка успешно отправлена',
        data: joinRequest,
      };
    });
  }

  //добавляем того кто отправил запрос то есть developer
  async acceptRequestByTeamlead(requestId: string) {
    return this.prisma.$transaction(async (tx) => {
      // ============================================
      // 1. Проверяем, что заявка существует
      // ============================================
      const requestToJoin = await tx.joinRequest.findUnique({
        where: { id: requestId },
        include: {
          sender: {
            select: {
              id: true,
              level: true,
            },
          },
        },
      });

      if (!requestToJoin) {
        throw new NotFoundException('Заявка не найдена');
      }

      const developerId = requestToJoin.sender.id;
      const developerLevel = requestToJoin.sender.level;
      const projectId = requestToJoin.projectId;
      const projectName = requestToJoin.projectName;

      // ============================================
      // 2. Проверяем, что проект существует
      // ============================================
      const project = await tx.project.findUnique({
        where: { id: projectId },
        select: {
          id: true,
          name: true,
          description: true,
          status: true,
          currentTeamCount: true,
          maxTeamCount: true,
          requiredRoles: true,
        },
      });

      if (!project) {
        throw new NotFoundException('Проект не найден');
      }

      // ============================================
      // 3. Проверяем статус заявки
      // ============================================
      if (requestToJoin.status === 'ACCEPTED') {
        throw new BadRequestException('Заявка уже принята');
      }
      if (requestToJoin.status === 'REJECTED') {
        throw new BadRequestException('Заявка уже отклонена');
      }
      if (requestToJoin.status === 'CANCELLED') {
        throw new BadRequestException('Заявка уже отменена');
      }

      // ============================================
      // 4. Проверяем, есть ли место в проекте
      // ============================================
      if (project.currentTeamCount >= project.maxTeamCount) {
        throw new BadRequestException('В проекте нет свободных мест');
      }

      // ============================================
      // 5. Находим роль, на которую подана заявка
      // ============================================
      const targetRole = await tx.projectRequiredRole.findFirst({
        where: {
          projectId: projectId,
          position: requestToJoin.senderDeveloperPosition,
          level: developerLevel,
        },
      });

      if (!targetRole) {
        throw new BadRequestException(
          `Роль "${requestToJoin.senderDeveloperPosition}" (${developerLevel}) не найдена в проекте`,
        );
      }

      if (targetRole.count <= 0) {
        throw new BadRequestException(
          `Нет свободных мест на роль "${requestToJoin.senderDeveloperPosition}" (${developerLevel})`,
        );
      }

      // ============================================
      // 6. Обновляем статус заявки
      // ============================================
      await tx.joinRequest.update({
        where: { id: requestId },
        data: {
          status: 'ACCEPTED',
        },
      });

      // ============================================
      // 7. Добавляем пользователя в проект
      // ============================================
      await tx.projectParticipant.create({
        data: {
          projectId: projectId,
          userId: developerId,
          role: 'DEVELOPER',
          level: developerLevel,
          position: requestToJoin.senderDeveloperPosition,
          joinedAt: new Date(),
        },
      });

      // ============================================
      // 8. Увеличиваем счетчик участников
      // ============================================
      await tx.project.update({
        where: { id: projectId },
        data: {
          currentTeamCount: {
            increment: 1,
          },
        },
      });

      // ============================================
      // 9. УВЕЛИЧИВАЕМ filledCount В ТАБЛИЦЕ РОЛЕЙ (занимаем место)
      // ============================================
      await tx.projectRequiredRole.update({
        where: { id: targetRole.id },
        data: {
          filledCount: {
           increment: 1,
          },
        },
      });

      // ============================================
      // 10. Создаем или обновляем developerProjectsDetails
      // ============================================
      const existingDetails = await tx.developerProjectsDetails.findFirst({
        where: {
          developer_UserId: developerId,
          developer_ProjectId: projectId,
        },
      });

      if (existingDetails) {
        await tx.developerProjectsDetails.update({
          where: { id: existingDetails.id },
          data: {
            developer_ProjectName: projectName,
            developer_ProjectDescription: project.description,
            developer_UserStatus: 'ACTIVE',
          },
        });
      } else {
        await tx.developerProjectsDetails.create({
          data: {
            developer_UserId: developerId,
            developer_ProjectId: projectId,
            developer_ProjectName: projectName,
            developer_ProjectDescription: project.description || '',
            developer_UserStatus: 'ACTIVE',
          },
        });
      }

      // ============================================
      // 11. Создаем уведомление
      // ============================================
      await this.notificationsService.acceptRequestByTeamlead_notification(
        requestId,
      );

      // ============================================
      // 12. Возвращаем результат
      // ============================================
      return {
        success: true,
        message: `Пользователь успешно принят в проект "${project.name}"`,
        data: {
          projectId: projectId,
          projectName: project.name,
          userId: developerId,
          role: requestToJoin.senderDeveloperPosition,
          level: developerLevel,
        },
      };
    });
  }

  //отклоняем запрос того кто отправил запрос то есть developer
  async rejectRequestByTeamlead(requestId: string) {
    // 1. Проверяем, что запрос существует
    const joinRequest = await this.prisma.joinRequest.findUnique({
      where: { id: requestId },
      include: {
        project: true,
      },
    });

    if (!joinRequest) {
      throw new NotFoundException('Запрос не найден');
    }

    // 3. Проверяем статус
    if (joinRequest.status === 'ACCEPTED') {
      throw new BadRequestException('Запрос уже принят');
    }
    if (joinRequest.status === 'REJECTED') {
      throw new BadRequestException('Запрос уже отклонен');
    }
    if (joinRequest.status === 'CANCELLED') {
      throw new BadRequestException('Запрос уже отменен');
    }

    // 4. Обновляем статус приглашения
    await this.prisma.joinRequest.update({
      where: { id: requestId },
      data: {
        status: 'REJECTED',
      },
    });

    await this.notificationsService.rejectRequestByTeamlead_notification(
      joinRequest.id,
    );

    return {
      success: true,
      message: 'Приглашение отклонено',
      data: {
        invitationId: joinRequest,
        projectId: joinRequest.projectId,
        projectName: joinRequest.project.name,
      },
    };
  }

  async getRequestsForTeamlead(
    currentUserId: string,
  ): Promise<JoinRequestResponseDto[]> {
    return await this.prisma.joinRequest.findMany({
      where: { receiverId: currentUserId, status: 'PENDING' },
      include: {
        receiver: true,
        sender: true,
        project: true,
      },
    });
  }
  
}
