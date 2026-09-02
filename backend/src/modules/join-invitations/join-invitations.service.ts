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
import { UserPosition } from '@prisma/client';
import { Level } from '../project/dto/create-project.dto';
import { JoinInvitationResponseDto } from './dto/response-join-inviting.dto';

@Injectable()
export class JoinInvitationsService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
  ) {}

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
          teamleadCreatorId: true,
          requiredRoles: true,
        },
      });

      if (!project) {
        throw new NotFoundException('Проект не найден');
      }

      // ---------- 3. Проверяем, что пользователь — тимлид ----------
      if (project.teamleadCreatorId !== teamleadId) {
        throw new ForbiddenException('Только тимлид может приглашать');
      }

      // ---------- 4. Проверяем, что приглашаемый не тимлид ----------
      if (project.teamleadCreatorId === developerId) {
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
  // 2. РАЗРАБОТЧИК ПРИНИМАЕТ ПРИГЛАШЕНИЕ
  // ============================================

  async acceptInvitationByDeveloper(invitationId: string) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Находим заявку
      const invitation = await tx.joinInvitation.findUnique({
        where: { id: invitationId },
        include: {
          receiver: true,
          project: true,
        },
      });

      if (!invitation) {
        throw new NotFoundException('Заявка не найдена');
      }

      const developerId = invitation.receiver.id;
      const developerName = invitation.receiver.name;
      const developerLevel = invitation.receiver.level;
      const developerRole = invitation.receiver.role;
      const projectName = invitation.project.name;
      // 2. Проверяем статус
      if (invitation.status === 'ACCEPTED') {
        throw new BadRequestException('Заявка уже принята');
      }
      if (invitation.status === 'REJECTED') {
        throw new BadRequestException('Заявка уже отклонена');
      }
      if (invitation.status === 'CANCELLED') {
        throw new BadRequestException('Заявка отменена');
      }

      const project = invitation.project;

      // 4. Проверяем, что проект активен
      if (project.status !== 'ACTIVE') {
        throw new BadRequestException('Проект не активен');
      }

      // 5. Проверяем, есть ли место
      if (project.currentTeamCount >= project.maxTeamCount) {
        throw new BadRequestException('В проекте нет свободных мест');
      }

      // 6. Проверяем, не участник ли уже
      const existingParticipant = await tx.projectParticipant.findUnique({
        where: {
          projectId_userId: {
            projectId: invitation.projectId,
            userId: developerId,
          },
        },
      });

      if (existingParticipant) {
        throw new BadRequestException('Пользователь уже в проекте');
      }

      // 9. Обновляем статус заявки
      await tx.joinInvitation.update({
        where: { id: invitationId },
        data: {
          status: 'ACCEPTED',
          message: `Заявка от ${developerName} одобрена`,
        },
      });

      // 10. Добавляем пользователя в проект
      await tx.projectParticipant.create({
        data: {
          projectId: invitation.projectId,
          userId: developerId,
          position: invitation.userPosition,
          level: developerLevel,
          role: 'DEVELOPER',
          joinedAt: new Date(),
        },
      });

      // 11. Увеличиваем счетчик участников
      await tx.project.update({
        where: { id: invitation.projectId },
        data: {
          currentTeamCount: {
            increment: 1,
          },
        },
      });
       
      // 12. Создаем детали разработчика
      // ---------- 10.  Создаем или обновляем developerProjectsDetails  если  разаработчик раньше покинул проект ----------
      const existingDetails = await tx.developerProjectsDetails.findFirst({
        where: {
          developer_UserId: developerId,
          developer_ProjectId: invitation.projectId,
        },
      });

      if (existingDetails) {
        //  Обновляем существующую запись
        await tx.developerProjectsDetails.update({
          where: {
            id: existingDetails.id,
          },
          data: {
            developer_UserId: developerId,
            developer_ProjectId: invitation.projectId,
            developer_ProjectName: projectName,
            developer_ProjectDescription: project.description,
            developer_UserStatus: 'ACTIVE',
          },
        });
      } else {
        //  Создаем новую запись
        await tx.developerProjectsDetails.create({
          data: {
            developer_UserId: developerId,
            developer_ProjectId: invitation.projectId,
            developer_ProjectName: projectName,
            developer_ProjectDescription: project.description,
            developer_UserStatus: 'ACTIVE',
          },
        });
      }
 
   

      return {
        success: true,
        message: `Пользователь ${developerName} принят в проект`,
        data: {
          projectId: invitation.projectId,
          projectName: project.name,
          userName: developerName,
          role: developerRole,
          level: developerLevel,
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
   await this.notificationsService.rejectInvitationByDeveloper_notification(invitationId)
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