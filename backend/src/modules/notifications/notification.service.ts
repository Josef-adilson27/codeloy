import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import {
  NotificationCategory,
  NotificationPriority,
  typeOfNotification,
} from './dto/create-notification.dto';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}
  async create(data: {
    receiverId: string;
    senderId: string;
    type: string;
    category: string;
    priority?: string;
    message?: string;
    url?: string;
    projectId?: string;
  }) {
    return this.prisma.notification.create({
      data: {
        receiverId: data.receiverId,
        senderId: data.senderId,
        type: data.type,
        category: data.category,
        priority: data.priority ?? 'NORMAL',
        message: data.message ?? null,
        url: data.url ?? null,
        projectId: data.projectId ?? null,
      },
    });
  }
  
  async getNotifications(id: string) {
    return this.prisma.notification.findMany({
      where: {
        receiverId: id,
      },
      orderBy: { createdAt: 'desc' },
      include: {
        receiver: true,
        sender: true,
      },
    });
  }

  async deleteOne(notificationId: string) {
    return await this.prisma.notification.deleteMany({
      where: { id: notificationId },
    });
  }

  async deleteAll(userId: string) {
    const result = await this.prisma.notification.deleteMany({
      where: { receiverId: userId },
    });

    return result.count; // Возвращаем количество удаленных записей
  }

  // когда тимлид принял заявку от разработчика на вступпление
  // отправляем уведомление  разработчику и всей комманде
  async acceptRequestByTeamlead_notification(requestId: string) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Находим проект
      const joinRequest = await tx.joinRequest.findUnique({
        where: { id: requestId },
        include: {
          receiver: true, // тимлид
          sender: true, // разработчик
          project: true,
        },
      });

      if (!joinRequest) {
        throw new NotFoundException(`Запрос с ID "${joinRequest}" не найден`);
      }
      const teamleadId = joinRequest.receiver.id;
      const teamleadName = joinRequest.receiver.name;
      const teamleadAvatar = joinRequest.receiver.avatar;

      const developerId = joinRequest.sender.id;
      const developerName = joinRequest.sender.name;
      const developerAvatar = joinRequest.sender.avatar;

      const projectId = joinRequest.project.id;
      const projectName = joinRequest.project.name;

      // 2. Находим исключемого пользователя
      const acceptingUser = await tx.user.findUnique({
        where: { id: developerId },
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      });

      if (!acceptingUser) {
        throw new NotFoundException(
          `Пользователь с ID "${developerId}" не найден`,
        );
      }

      // 4. Получаем всех участников проекта (кроме исключенного и тимлида)
      const teamMembers = await tx.projectParticipant.findMany({
        where: {
          projectId: projectId,
          userId: {
            notIn: [developerId, teamleadId],
          },
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
      });

      // 5. Создаем уведомление для каждого участника команды
      const notifications: any[] = [];
      for (const member of teamMembers) {
        const notification = await tx.notification.create({
          data: {
            receiverId: member.userId,
            senderId: teamleadId,
            type: typeOfNotification.PROJECT_MEMBER_ADDED,
            category: NotificationCategory.PROJECT,
            priority: NotificationPriority.MEDIUM,
            message: `Новый участник проекта "${projectName}: ${acceptingUser.name}`,
            createdAt: new Date(),
          },
        });
        notifications.push(notification);
      }

      // Уведомление самому принитому пользователю
      await tx.notification.create({
        data: {
          receiverId: developerId,
          senderId: teamleadId,
          type: typeOfNotification.PROJECT_MEMBER_KICKED,
          category: NotificationCategory.PROJECT,
          priority: NotificationPriority.HIGH,
          message: `Вас приняли в проек "${projectName}!`,
          createdAt: new Date(),
        },
      });
    });
  }

  // когда тимлид отклонил заявку от разработчика на вступпление
  // отправляем уведомление только разработчику
  async rejectRequestByTeamlead_notification(requestId: string) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Находим приглашение с проектом
      const joinRequest = await tx.joinRequest.findUnique({
        where: { id: requestId },
        include: {
          receiver: true, // тимлид
          sender: true, // разработчик
          project: true,
        },
      });

      if (!joinRequest) {
        throw new NotFoundException(
          `Приглашение с ID "${requestId}" не найдено`,
        );
      }

      const teamleadId = joinRequest.receiver.id;
      const teamleadName = joinRequest.receiver.name;
      const teamleadAvatar = joinRequest.receiver.avatar;

      const developerId = joinRequest.sender.id;
      const developerName = joinRequest.sender.name;
      const developerAvatar = joinRequest.sender.avatar;

      const projectId = joinRequest.project.id;
      const projectName = joinRequest.project.name;

      // 3. Создаем уведомление
      const notification = await tx.notification.create({
        data: {
          receiverId: developerId,
          senderId: teamleadId,
          type: typeOfNotification.PROJECT_JOIN_REJECTED,
          category: NotificationCategory.PROJECT,
          priority: NotificationPriority.HIGH,
          message: ` ${teamleadName} отклонил ваш запрос на вступление в проект "${projectName}"`,
          createdAt: new Date(),
        },
      });
      return {
        success: true,
        notification,
        projectName: projectName,
        receiverId: developerId,
      };
    });
  }

  // когда  разработчик отклонил приглашение от тимлида на вступпление
  // отправляем уведомление только тимлиду
  async rejectInvitationByDeveloper_notification(invitationId: string) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Находим приглашение с проектом
      const joinInvitation = await tx.joinInvitation.findUnique({
        where: { id: invitationId },
        include: {
          receiver: true, // тимлид
          sender: true, // разработчик
          project: true,
        },
      });

      if (!joinInvitation) {
        throw new NotFoundException(
          `Приглашение с ID "${invitationId}" не найдено`,
        );
      }

      const teamleadId = joinInvitation.sender.id;
      const teamleadName = joinInvitation.sender.name;
      const teamleadAvatar = joinInvitation.sender.avatar;

      const developerId = joinInvitation.receiver.id;
      const developerName = joinInvitation.receiver.name;
      const developerAvatar = joinInvitation.receiver.avatar;

      const projectId = joinInvitation.project.id;
      const projectName = joinInvitation.project.name;

      // 3. Создаем уведомление
      const notification = await tx.notification.create({
        data: {
          receiverId: teamleadId,
          senderId: developerId,
          type: typeOfNotification.PROJECT_JOIN_REJECTED,
          category: NotificationCategory.PROJECT,
          priority: NotificationPriority.HIGH,
          message: ` ${developerName} отклонил вашe приглашение на вступление в проект "${projectName}"`,
          createdAt: new Date(),
        },
      });
      return {
        success: true,
        notification,
        projectName: projectName,
        receiverId: developerId,
      };
    });
  }

  // когда разработчик принял приглашение  от тимлида на вступпление
  // отправляем уведомление  тимлиду и всей комманде
  async acceptInvitationByDeveloper_notification(invitationId: string) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Находим проект
      const joinInvitation = await tx.joinInvitation.findUnique({
        where: { id: invitationId },
        include: {
          receiver: true, //тимлид
          sender: true, //разработчик
          project: true,
        },
      });

      if (!joinInvitation) {
        throw new NotFoundException(
          `Запрос с ID "${joinInvitation}" не найден`,
        );
      }

      const teamleadId = joinInvitation.sender.id;
      const teamleadName = joinInvitation.sender.name;
      const teamleadAvatar = joinInvitation.sender.avatar;

      const developerId = joinInvitation.receiver.id;
      const developerName = joinInvitation.receiver.name;
      const developerAvatar = joinInvitation.receiver.avatar;

      const projectId = joinInvitation.project.id;
      const projectName = joinInvitation.project.name;

      // 2. Находим исключемого пользователя
      const acceptingUser = await tx.user.findUnique({
        where: { id: developerId },
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      });

      if (!acceptingUser) {
        throw new NotFoundException(
          `Пользователь с ID "${developerId}" не найден`,
        );
      }

      // 4. Получаем всех участников проекта (кроме исключенного и тимлида)
      const teamMembers = await tx.projectParticipant.findMany({
        where: {
          projectId: projectId,
          userId: {
            notIn: [developerId, teamleadId],
          },
        },
      });

      // 5. Создаем уведомление для каждого участника команды
      const notifications: any[] = [];
      for (const member of teamMembers) {
        const notification = await tx.notification.create({
          data: {
            receiverId: member.userId,
            senderId: teamleadId,
            type: typeOfNotification.PROJECT_MEMBER_KICKED,
            category: NotificationCategory.PROJECT,
            priority: NotificationPriority.MEDIUM,
            message: `Новый участник проекта "${projectName}: ${acceptingUser.name}`,
            createdAt: new Date(),
          },
        });
        notifications.push(notification);
      }

      // Уведомление тимлиду о приняти приглашения
      await tx.notification.create({
        data: {
          receiverId: teamleadId,
          senderId: developerId,
          type: typeOfNotification.PROJECT_MEMBER_ADDED,
          category: NotificationCategory.PROJECT,
          priority: NotificationPriority.HIGH,
          message: `Вас приняли в проект "${projectName}"`,
          createdAt: new Date(),
        },
      });
    });
  }

  async kickOutNotification(
    projectId: string,
    kickedUserId: string,
    kickOutReason: string,
  ) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Находим проект
      const project = await tx.project.findUnique({
        where: { id: projectId },
        select: {
          id: true,
          name: true,
          teamleadId: true,
        },
      });

      if (!project) {
        throw new NotFoundException(`Проект с ID "${projectId}" не найден`);
      }

      // 2. Находим исключемого пользователя
      const kickedUser = await tx.user.findUnique({
        where: { id: kickedUserId },
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      });

      if (!kickedUser) {
        throw new NotFoundException(
          `Пользователь с ID "${kickedUserId}" не найден`,
        );
      }

      // 4. Получаем всех участников проекта (кроме исключенного и тимлида)
      const teamMembers = await tx.projectParticipant.findMany({
        where: {
          projectId: project.id,
          userId: {
            notIn: [kickedUserId, project.teamleadId],
          },
        },
      });

      // 5. Создаем уведомление для каждого участника команды
      const notifications: any[] = [];
      for (const member of teamMembers) {
        const notification = await tx.notification.create({
          data: {
            receiverId: member.userId,
            senderId: project.teamleadId,
            type: typeOfNotification.PROJECT_MEMBER_KICKED,
            category: NotificationCategory.PROJECT,
            priority: NotificationPriority.MEDIUM,
            message: `${kickedUser.name} исключен из проекта "${project.name}. Причина: ${kickOutReason}`,
            createdAt: new Date(),
          },
        });
        notifications.push(notification);
      }

      // Уведомление самому исключенному пользователю
      await tx.notification.create({
        data: {
          receiverId: kickedUserId,
          senderId: project.teamleadId,
          type: typeOfNotification.PROJECT_MEMBER_KICKED,
          category: NotificationCategory.PROJECT,
          priority: NotificationPriority.HIGH,
          message: `Вас исключили из проекта "${project.name}: Причина: "${kickOutReason}"`,
          createdAt: new Date(),
        },
      });
    });
  }

  async leftProjectNotification(
    projectId: string,
    leftUserId: string,
    leftReason: string,
  ) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Находим проект
      const project = await tx.project.findUnique({
        where: { id: projectId },
        select: {
          id: true,
          name: true,
          teamleadId: true,
        },
      });

      if (!project) {
        throw new NotFoundException(`Проект с ID "${projectId}" не найден`);
      }

      // 2. Находим исключемого пользователя
      const leftUser = await tx.user.findUnique({
        where: { id: leftUserId },
        select: {
          id: true,
          name: true,
          avatar: true,
        },
      });

      if (!leftUser) {
        throw new NotFoundException(
          `Пользователь с ID "${leftUserId}" не найден`,
        );
      }

      // 4. Получаем всех участников проекта (кроме исключенного и тимлида)
      const teamMembers = await tx.projectParticipant.findMany({
        where: {
          projectId: project.id,
          userId: {
            notIn: [leftUserId],
          },
        },
      });

      // 5. Создаем уведомление для каждого участника команды (и для тимлида)
      const notifications: any[] = [];
      for (const member of teamMembers) {
        const notification = await tx.notification.create({
          data: {
            receiverId: member.userId,
            senderId: leftUserId,
            type: typeOfNotification.PROJECT_MEMBER_KICKED,
            category: NotificationCategory.PROJECT,
            priority: NotificationPriority.MEDIUM,
            message: ` ${leftUser.name} покинул проект "${project.name}: Причина: "${leftReason}"`,
            createdAt: new Date(),
          },
        });
        notifications.push(notification);
      }
    });
  }

  async votedParticipantsNotification(data: {
    projectUrl: string;
    acceptedDeveloperIds: string[];
    rejectedDeveloperIds: string[];
    senderId: string; // тимлид, запустивший проект
    projectName: string; // название проекта — для текста уведомления
  }) {
    const {
      projectUrl,
      acceptedDeveloperIds,
      rejectedDeveloperIds,
      senderId,
      projectName,
    } = data;

    // Собираем все уведомления в один массив
    const notifications = [
      // Принятые — со ссылкой на реальный проект
      ...acceptedDeveloperIds.map((receiverId) => ({
        receiverId,
        senderId,
        url: projectUrl,
        type: 'PROJECT_ACCEPTED',
        category: 'PROJECT',
        priority: 'HIGH',
        message: `🎉 Вас приняли в проект "${projectName}".`,
      })),

      // Отклонённые — без ссылки на проект, только поддержка
      ...rejectedDeveloperIds.map((receiverId) => ({
        receiverId,
        senderId,
        type: 'PROJECT_REJECTED',
        category: 'PROJECT',
        priority: 'NORMAL',
        message: `К сожалению, в этот раз проект "${projectName}" набрал команду без вас. Попробуйте другие проекты — они ждут вас.`,
      })),
    ];

    if (notifications.length === 0) return { count: 0 };

    // createMany — один запрос вместо N
    const result = await this.prisma.notification.createMany({
      data: notifications,
      skipDuplicates: true, // на случай повторного запуска
    });

    return { count: result.count };
  }
}
