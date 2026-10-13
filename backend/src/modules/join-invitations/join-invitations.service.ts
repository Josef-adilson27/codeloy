import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateJoinInvitigDto } from './dto/create-join-invitig.dto';
import { UpdateJoinInvitigDto } from './dto/update-join-invitig.dto';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notification.service';
import { UserJwtType } from '../auth/user.types.ts/user.types';

import { JoinInvitationResponseDto } from './dto/response-join-inviting.dto';
import { JoinRequestStatus, UserPosition } from '@prisma/client';

@Injectable()
export class JoinInvitationsService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
  ) {}

  // ============================================
  // 2. ТИМЛИД СОЗДАЕТ ПРИГЛАШЕНИЕ НА ПРОЕКТ НА РОЛЬ
  // ============================================
  async createInvitationByTeamlead(
    user: UserJwtType,
    data: CreateJoinInvitigDto,
  ) {
    //  Используем транзакцию
    return this.prisma.$transaction(async (tx) => {
      // ---------- 1. Подготовка данных ----------
      const teamleadId = user.id;
      const teamleadName = user.name;
      const projectId = data.projectId;
      const developerId = data.receiverId;
      const developerPosition = data.position;
      const developerLevel = data.level;

      // ---------- 2. Проверяем проект ----------
      const project = await tx.project.findUnique({
        where: { id: projectId },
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

      // ---------- 3. Проверяем, что пользователь — тимлид ----------
      if (project.teamleadId !== teamleadId) {
        throw new ForbiddenException('Только тимлид может приглашать');
      }

      // ---------- 4. Проверяем, что приглашаемый не тимлид ----------
      if (project.teamleadId === developerId) {
        throw new BadRequestException('Нельзя пригласить тимлида');
      }

      // ---------- 5. Проверяем, что приглашаемый существует ----------
      const receiver = await tx.user.findUnique({
        where: { id: developerId },
        select: {
          id: true,
          name: true,
          avatar: true,
          level: true,
        },
      });

      if (!receiver) {
        throw new NotFoundException('Пользователь не найден');
      }

      // ---------- 6. Проверяем, есть ли место в проекте ----------
      if (project.currentTeamCount >= project.maxTeamCount) {
        throw new BadRequestException('В проекте нет свободных мест');
      }

      // ---------- 7. Проверяем, что пользователь не участник ----------
      const existingParticipant = await tx.projectParticipant.findUnique({
        where: {
          projectId_userId: {
            projectId: projectId,
            userId: developerId,
          },
        },
      });

      if (existingParticipant) {
        throw new BadRequestException('Пользователь уже участвует в проекте');
      }

      // ---------- 8. Проверяем, нет ли уже активного приглашения ----------
      const existingInvitation = await tx.joinInvitation.findFirst({
        where: {
          projectId: projectId,
          receiverId: developerId,
          status: 'PENDING',
        },
      });

      if (existingInvitation) {
        throw new ConflictException(
          'Пользователь уже имеет активное приглашение',
        );
      }

      // ---------- 9. Проверяем доступность роли ----------
      const currentRoles = project.requiredRoles as {
        id: string;
        position: string;
        level: string;
        techStack: string[];
        count: number;
        requirements: string;
      }[];

      const targetRole = currentRoles.find(
        (r) => r.position === developerPosition && r.level === developerLevel,
      );

      if (!targetRole || targetRole.count <= 0) {
        throw new BadRequestException('Нет доступных мест на эту роль');
      }

      // ---------- 10. Создаем приглашение ----------
      const invitation = await tx.joinInvitation.create({
        data: {
          senderId: teamleadId,
          receiverId: developerId,
          userPosition: developerPosition,
          projectId: projectId,
          message: `${teamleadName} приглашает вас в проект "${project.name}" на позицию ${developerPosition} (${developerLevel})`,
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

      // ---------- 11. Возвращаем результат ----------
      return {
        success: true,
        message: `Приглашение отправлено пользователю ${receiver.name}`,
        data: invitation,
      };
    });
  }

  // ============================================
  // 2. ТИМЛИД СОЗДАЕТ ПРИГЛАШЕНИЕ НА ПРОЕКТ  ПО ГОЛОСУЕМОМУ ПРОЕКТУ
  // ============================================
  async createInvitationsByTeamleadForVotingProject(data: {
    projectId: string;
    acceptedDeveloperIds: string[];
    senderId: string; // тимлид, запустивший проект
    projectTitle: string; // для текста сообщения
    userPosition?: UserPosition; // роль, на которую приглашают (по умолчанию DEVELOPER)
  }) {
      const {
    projectId,
    acceptedDeveloperIds,
    senderId,
    projectTitle,
    userPosition = 'DEVELOPER' as UserPosition,
  } = data;

  if (acceptedDeveloperIds.length === 0) {
    return { count: 0 };
  }

  const invitations = acceptedDeveloperIds.map((receiverId) => ({
    receiverId,
    senderId,
    projectId,
    userPosition,
    message: `🎉 Вас приглашают в команду проекта "${projectTitle}". Примите приглашение, чтобы присоединиться.`,
    status: 'PENDING' as JoinRequestStatus,
  }));

  const result = await this.prisma.joinInvitation.createMany({
    data: invitations,
    skipDuplicates: true,
  });

  return { count: result.count };


  }

  // ============================================
  // 2. РАЗРАБОТЧИК ПРИНИМАЕТ ПРИГЛАШЕНИЕ
  // ============================================

  async acceptInvitationByDeveloper(invitationId: string) {
    return this.prisma.$transaction(async (tx) => {
      // ============================================
      // 1. Находим приглашение
      // ============================================
      const invitation = await tx.joinInvitation.findUnique({
        where: { id: invitationId },
        include: {
          receiver: {
            select: {
              id: true,
              name: true,
              level: true,
              role: true,
            },
          },
          project: {
            select: {
              id: true,
              name: true,
              description: true,
              status: true,
              currentTeamCount: true,
              maxTeamCount: true,
            },
          },
        },
      });

      if (!invitation) {
        throw new NotFoundException('Приглашение не найдено');
      }

      const developerId = invitation.receiver.id;
      const developerName = invitation.receiver.name;
      const developerLevel = invitation.receiver.level;
      const developerRole = invitation.receiver.role;
      const project = invitation.project;
      const projectId = project.id;
      const projectName = project.name;

      // ============================================
      // 2. Проверяем статус приглашения
      // ============================================
      if (invitation.status === 'ACCEPTED') {
        throw new BadRequestException('Приглашение уже принято');
      }
      if (invitation.status === 'REJECTED') {
        throw new BadRequestException('Приглашение уже отклонено');
      }
      if (invitation.status === 'CANCELLED') {
        throw new BadRequestException('Приглашение отменено');
      }

      // ============================================
      // 3. Проверяем, что проект активен
      // ============================================
      if (project.status !== 'ACTIVE') {
        throw new BadRequestException('Проект не активен');
      }

      // ============================================
      // 4. Проверяем, есть ли место в проекте
      // ============================================
      if (project.currentTeamCount >= project.maxTeamCount) {
        throw new BadRequestException('В проекте нет свободных мест');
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
      // 6.  Находим роль, на которую приглашают
      // ============================================
      const targetRole = await tx.projectRequiredRole.findFirst({
        where: {
          projectId: projectId,
          position: invitation.userPosition,
          level: developerLevel,
        },
      });

      if (!targetRole) {
        throw new BadRequestException(
          `Роль "${invitation.userPosition}" (${developerLevel}) не найдена в проекте`,
        );
      }

      if (targetRole.count <= 0) {
        throw new BadRequestException(
          `Нет свободных мест на роль "${invitation.userPosition}" (${developerLevel})`,
        );
      }

      // ============================================
      // 7. Обновляем статус приглашения
      // ============================================
      await tx.joinInvitation.update({
        where: { id: invitationId },
        data: {
          status: 'ACCEPTED',
          message: `Приглашение принято пользователем ${developerName}`,
        },
      });

      // ============================================
      // 8. Добавляем пользователя в проект
      // ============================================
      await tx.projectParticipant.create({
        data: {
          projectId: projectId,
          userId: developerId,
          position: invitation.userPosition,
          level: developerLevel,
          role: 'DEVELOPER',
          joinedAt: new Date(),
        },
      });

      // ============================================
      // 9. Увеличиваем счетчик участников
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
      // 10. УМЕНЬШАЕМ filledCount В ТАБЛИЦЕ РОЛЕЙ (занимаем место)
      // ============================================
      await tx.projectRequiredRole.update({
        where: { id: targetRole.id },
        data: {
          filledCount: {
            decrement: 1,
          },
        },
      });

      // ============================================
      // 11. Создаем или обновляем developerProjectsDetails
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
      // 12. Отправляем уведомления
      // ============================================
      await this.notificationsService.acceptInvitationByDeveloper_notification(
        invitationId,
      );

      // ============================================
      // 13. Возвращаем результат
      // ============================================
      return {
        success: true,
        message: `Вы успешно присоединились к проекту "${projectName}"`,
        data: {
          projectId: projectId,
          projectName: projectName,
          userName: developerName,
          role: developerRole,
          level: developerLevel,
          position: invitation.userPosition,
        },
      };
    });
  }

  // ============================================
  // 3. РАЗРАБОТЧИК ОТКЛОНЯЕТ ПРИГЛАШЕНИЕ
  // ============================================

  async rejectInvitationByDeveloper(invitationId: string) {
    // 1. Находим приглашение
    const invitation = await this.prisma.joinInvitation.findUnique({
      where: { id: invitationId },
    });

    if (!invitation) {
      throw new NotFoundException('Приглашение не найдено');
    }

    // 3. Проверяем статус
    if (invitation.status !== 'PENDING') {
      throw new BadRequestException('Приглашение уже обработано');
    }

    // 4. Обновляем статус
    await this.prisma.joinInvitation.update({
      where: { id: invitationId },
      data: {
        status: 'REJECTED',
      },
    });
    await this.notificationsService.rejectInvitationByDeveloper_notification(
      invitationId,
    );
    return {
      success: true,
      message: 'Приглашение отклонено',
    };
  }

  async getInvitationsForTeamlead(
    currentUserId: string,
  ): Promise<JoinInvitationResponseDto[]> {
    const invitations = await this.prisma.joinInvitation.findMany({
      where: {
        receiverId: currentUserId,
        status: 'PENDING',
      },
      include: {
        receiver: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
          },
        },
        sender: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
          },
        },
        project: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    return invitations;
  }
}
