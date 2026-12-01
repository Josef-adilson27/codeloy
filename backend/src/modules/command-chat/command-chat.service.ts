import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ChatSseService } from '../sse/chat-sse.service';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { NotificationsService } from '../notifications/notification.service';
import {
  NotificationCategory,
  NotificationPriority,
  typeOfNotification,
} from '../notifications/dto/create-notification.dto';
import {
  ALLOWED_FILE_MIME_TYPES,
  MAX_CHAT_FILE_SIZE,
} from '../cloudinary/chat-file.constants';
import { CommandChatInvitation, ProjectMessageType } from '@prisma/client';
import { CreateCommandGroupDto } from './dto/command-chat.dto';

@Injectable()
export class CommandChatService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly chatSse: ChatSseService,
    private readonly cloudinaryService: CloudinaryService,
    private readonly notificationsService: NotificationsService,
  ) {}

  roomKey(groupId: string): string {
    return `command_chat:${groupId}`;
  }

  private async ensureTeamlead(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, avatar: true, role: true },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }

    if (user.role !== 'TEAMLEAD') {
      throw new ForbiddenException(
        'Создавать командные групповые чаты и приглашать участников может только тимлид',
      );
    }

    return user;
  }

  async ensureMember(groupId: string, userId: string) {
    const member = await this.prisma.commandChatMember.findUnique({
      where: { groupId_userId: { groupId, userId } },
      select: { id: true, role: true, userId: true, groupId: true },
    });

    if (!member) {
      throw new ForbiddenException(
        'Вы не являетесь участником этого группового чата',
      );
    }

    return member;
  }

  // ============================================
  // ПОИСК ПОЛЬЗОВАТЕЛЕЙ ПО ИМЕНИ (ТОЛЬКО ДЛЯ ТИМЛИДА)
  // ============================================
  async searchUsersForInvite(
    teamleadId: string,
    query?: string,
    groupId?: string,
  ) {
    await this.ensureTeamlead(teamleadId);

    const teamleadProjects = await this.prisma.project.findMany({
      where: { teamleadId },
      select: {
        id: true,
        participants: {
          where: { userId: { not: teamleadId } },
          select: { userId: true },
        },
      },
    });

    const teammateIds = new Set<string>();
    for (const p of teamleadProjects) {
      for (const part of p.participants) {
        teammateIds.add(part.userId);
      }
    }

    const trimmed = query?.trim();
    const users = await this.prisma.user.findMany({
      where: {
        id: { not: teamleadId },
        deletedAt: null,
        ...(trimmed
          ? {
              name: {
                contains: trimmed,
                mode: 'insensitive',
              },
            }
          : {}),
      },
      select: {
        id: true,
        name: true,
        avatar: true,
        role: true,
        specialization: true,
      },
      orderBy: { name: 'asc' },
      take: 40,
    });

    let memberSet = new Set<string>();
    let pendingSet = new Set<string>();

    if (groupId) {
      const group = await this.prisma.commandChatGroup.findUnique({
        where: { id: groupId },
        select: { teamleadId: true },
      });
      if (!group) throw new NotFoundException('Группа не найдена');
      if (group.teamleadId !== teamleadId) {
        throw new ForbiddenException('Только создатель группы может приглашать участников');
      }

      const [members, pendingInvites] = await Promise.all([
        this.prisma.commandChatMember.findMany({
          where: { groupId },
          select: { userId: true },
        }),
        this.prisma.commandChatInvitation.findMany({
          where: { groupId, status: 'PENDING' },
          select: { receiverId: true },
        }),
      ]);

      memberSet = new Set(members.map((m) => m.userId));
      pendingSet = new Set(pendingInvites.map((i) => i.receiverId));
    }

    return users
      .map((u) => ({
        id: u.id,
        name: u.name,
        avatar: u.avatar,
        role: u.role,
        specialization: u.specialization,
        isTeammate: teammateIds.has(u.id),
        memberStatus: memberSet.has(u.id)
          ? ('MEMBER' as const)
          : pendingSet.has(u.id)
            ? ('PENDING' as const)
            : null,
      }))
      .sort((a, b) => {
        if (a.isTeammate !== b.isTeammate) return a.isTeammate ? -1 : 1;
        return a.name.localeCompare(b.name, 'ru');
      })
      .slice(0, 25);
  }

  // ============================================
  // СОЗДАТЬ КОМАНДНУЮ ГРУППУ (ТОЛЬКО ТИМЛИД)
  // ============================================
  async createGroup(teamleadId: string, dto: CreateCommandGroupDto) {
    const teamlead = await this.ensureTeamlead(teamleadId);

    const name = dto.name.trim();
    if (!name) {
      throw new BadRequestException('Название группы не может быть пустым');
    }

    if (dto.projectId) {
      const project = await this.prisma.project.findUnique({
        where: { id: dto.projectId },
        select: { id: true, teamleadId: true },
      });
      if (!project) {
        throw new NotFoundException('Указанный проект не найден');
      }
      if (project.teamleadId !== teamleadId) {
        throw new ForbiddenException(
          'Вы можете привязать группу только к своему проекту',
        );
      }
    }

    const group = await this.prisma.$transaction(async (tx) => {
      const created = await tx.commandChatGroup.create({
        data: {
          name,
          description: dto.description?.trim() || null,
          teamleadId,
          projectId: dto.projectId || null,
        },
      });

      await tx.commandChatMember.create({
        data: {
          groupId: created.id,
          userId: teamleadId,
          role: 'TEAMLEAD',
        },
      });

      return created;
    });

    const uniqueInvitees = Array.from(
      new Set((dto.inviteeIds ?? []).filter((id) => id && id !== teamleadId)),
    );

    if (uniqueInvitees.length > 0) {
      await this.dispatchInvitations(group.id, teamlead, uniqueInvitees);
    }

    return this.getGroupByIdForMember(group.id, teamleadId);
  }

  // ============================================
  // ПРИГЛАСИТЬ УЧАСТНИКОВ В ГРУППУ (ТОЛЬКО СОЗДАТЕЛЬ-ТИМЛИД)
  // ============================================
  async inviteMembers(
    groupId: string,
    teamleadId: string,
    userIds: string[],
    customMessage?: string,
  ) {
    const teamlead = await this.ensureTeamlead(teamleadId);

    const group = await this.prisma.commandChatGroup.findUnique({
      where: { id: groupId },
      select: { id: true, name: true, teamleadId: true, projectId: true },
    });

    if (!group) {
      throw new NotFoundException('Групповой чат не найден');
    }

    if (group.teamleadId !== teamleadId) {
      throw new ForbiddenException(
        'Приглашать участников может только тимлид, создавший группу',
      );
    }

    const uniqueIds = Array.from(
      new Set(userIds.filter((id) => id && id !== teamleadId)),
    );
    if (uniqueIds.length === 0) {
      throw new BadRequestException('Выберите хотя бы одного пользователя');
    }

    const result = await this.dispatchInvitations(
      group.id,
      teamlead,
      uniqueIds,
      customMessage,
    );

    this.chatSse.broadcastToRoom(this.roomKey(groupId), {
      type: 'invitations_updated',
      groupId,
    });

    return result;
  }

  private async dispatchInvitations(
    groupId: string,
    teamlead: { id: string; name: string },
    targetUserIds: string[],
    customMessage?: string,
  ) {
    const group = await this.prisma.commandChatGroup.findUnique({
      where: { id: groupId },
      select: { id: true, name: true, projectId: true },
    });
    if (!group) throw new NotFoundException('Группа не найдена');

    const [validUsers, existingMembers, existingPending] = await Promise.all([
      this.prisma.user.findMany({
        where: { id: { in: targetUserIds }, deletedAt: null },
        select: { id: true, name: true, avatar: true, role: true },
      }),
      this.prisma.commandChatMember.findMany({
        where: { groupId, userId: { in: targetUserIds } },
        select: { userId: true },
      }),
      this.prisma.commandChatInvitation.findMany({
        where: {
          groupId,
          receiverId: { in: targetUserIds },
          status: 'PENDING',
        },
        select: { receiverId: true },
      }),
    ]);

    const memberSet = new Set(existingMembers.map((m) => m.userId));
    const pendingSet = new Set(existingPending.map((p) => p.receiverId));

    const toInvite = validUsers.filter(
      (u) => !memberSet.has(u.id) && !pendingSet.has(u.id),
    );

    const inviteText =
      customMessage?.trim() ||
      `${teamlead.name} приглашает вас в групповой чат «${group.name}»`;

    const createdInvitations: CommandChatInvitation[] = [];

    for (const receiver of toInvite) {
      const notification = await this.notificationsService.create({
        receiverId: receiver.id,
        senderId: teamlead.id,
        type: typeOfNotification.COMMAND_CHAT_INVITE,
        category: NotificationCategory.PROJECT,
        priority: NotificationPriority.HIGH,
        url: '/profile/chat?mode=groups',
        projectId: group.projectId ?? undefined,
        message: inviteText,
      });

      const invitation = await this.prisma.commandChatInvitation.upsert({
        where: {
          groupId_receiverId: {
            groupId,
            receiverId: receiver.id,
          },
        },
        update: {
          senderId: teamlead.id,
          status: 'PENDING',
          notificationId: notification.id,
          message: inviteText,
          respondedAt: null,
          createdAt: new Date(),
        },
        create: {
          groupId,
          senderId: teamlead.id,
          receiverId: receiver.id,
          status: 'PENDING',
          notificationId: notification.id,
          message: inviteText,
        },
      });

      createdInvitations.push(invitation);

      this.chatSse.sendToUser(receiver.id, {
        type: 'command_chat_invite',
        groupId,
        invitationId: invitation.id,
      });
    }

    return {
      invitedCount: createdInvitations.length,
      skippedCount: targetUserIds.length - createdInvitations.length,
      invitations: createdInvitations,
    };
  }

  // ============================================
  // СПИСОК МОИХ КОМАНДНЫХ ГРУПП
  // ============================================
  async getMyGroups(userId: string) {
    const memberships = await this.prisma.commandChatMember.findMany({
      where: { userId },
      include: {
        group: {
          include: {
            teamlead: {
              select: { id: true, name: true, avatar: true, role: true },
            },
            project: {
              select: { id: true, name: true },
            },
            members: {
              include: {
                user: {
                  select: {
                    id: true,
                    name: true,
                    avatar: true,
                    role: true,
                    specialization: true,
                  },
                },
              },
              orderBy: { joinedAt: 'asc' },
            },
            _count: {
              select: {
                members: true,
                invitations: { where: { status: 'PENDING' } },
              },
            },
          },
        },
      },
      orderBy: { group: { updatedAt: 'desc' } },
    });

    const result = await Promise.all(
      memberships.map(async (m) => {
        const g = m.group;
        const lastMessage = await this.prisma.commandChatMessage.findFirst({
          where: { groupId: g.id },
          orderBy: { createdAt: 'desc' },
          include: { author: { select: { name: true } } },
        });

        const formattedLastText = lastMessage
          ? lastMessage.text
            ? `${lastMessage.author.name}: ${lastMessage.text.substring(0, 50)}`
            : `${lastMessage.author.name}: 📎 Вложение`
          : null;

        return {
          id: g.id,
          name: g.name,
          description: g.description,
          teamleadId: g.teamleadId,
          projectId: g.projectId,
          project: g.project,
          teamlead: g.teamlead,
          myRole: m.role,
          membersCount: g._count.members,
          pendingInvitationsCount: g._count.invitations,
          members: g.members.map((member) => ({
            id: member.id,
            userId: member.userId,
            role: member.role,
            joinedAt: member.joinedAt,
            user: member.user,
          })),
          chat: {
            lastMessage: formattedLastText,
            lastMessageAuthor: lastMessage?.author.name ?? null,
            lastMessageText: lastMessage
              ? lastMessage.text || '📎 Вложение'
              : null,
            lastMessageTime: lastMessage?.createdAt.toISOString() ?? null,
          },
          createdAt: g.createdAt,
          updatedAt: g.updatedAt,
        };
      }),
    );

    result.sort((a, b) => {
      const aTime = new Date(a.chat.lastMessageTime || a.updatedAt).getTime();
      const bTime = new Date(b.chat.lastMessageTime || b.updatedAt).getTime();
      return bTime - aTime;
    });

    return result;
  }

  private async getGroupByIdForMember(groupId: string, userId: string) {
    const groups = await this.getMyGroups(userId);
    const found = groups.find((g) => g.id === groupId);
    if (!found) {
      throw new NotFoundException('Групповой чат не найден');
    }
    return found;
  }

  // ============================================
  // ВХОДЯЩИЕ ПРИГЛАШЕНИЯ В КОМАНДНЫЕ ЧАТЫ
  // ============================================
  async getPendingInvitations(userId: string) {
    const invitations = await this.prisma.commandChatInvitation.findMany({
      where: {
        receiverId: userId,
        status: 'PENDING',
      },
      include: {
        group: {
          select: {
            id: true,
            name: true,
            description: true,
            project: { select: { id: true, name: true } },
            _count: { select: { members: true } },
          },
        },
        sender: {
          select: { id: true, name: true, avatar: true, role: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return invitations.map((inv) => ({
      id: inv.id,
      groupId: inv.groupId,
      senderId: inv.senderId,
      receiverId: inv.receiverId,
      status: inv.status,
      message: inv.message,
      createdAt: inv.createdAt,
      group: {
        id: inv.group.id,
        name: inv.group.name,
        description: inv.group.description,
        project: inv.group.project,
        membersCount: inv.group._count.members,
      },
      sender: inv.sender,
    }));
  }

  // ============================================
  // ПРИНЯТЬ ПРИГЛАШЕНИЕ -> ДОБАВЛЯЕМ В ГРУППУ + УВЕДОМЛЯЕМ ТИМЛИДА
  // ============================================
  async acceptInvitation(invitationId: string, userId: string) {
    const invitation = await this.prisma.commandChatInvitation.findUnique({
      where: { id: invitationId },
      include: {
        group: { select: { id: true, name: true, projectId: true } },
        receiver: { select: { id: true, name: true, avatar: true, role: true } },
      },
    });

    if (!invitation) {
      throw new NotFoundException('Приглашение не найдено');
    }

    if (invitation.receiverId !== userId) {
      throw new ForbiddenException('Вы не можете ответить на чужое приглашение');
    }

    if (invitation.status !== 'PENDING') {
      throw new BadRequestException('На это приглашение уже дан ответ');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.commandChatMember.upsert({
        where: {
          groupId_userId: {
            groupId: invitation.groupId,
            userId,
          },
        },
        update: {},
        create: {
          groupId: invitation.groupId,
          userId,
          role: 'MEMBER',
        },
      });

      await tx.commandChatInvitation.update({
        where: { id: invitationId },
        data: {
          status: 'ACCEPTED',
          respondedAt: new Date(),
        },
      });

      if (invitation.notificationId) {
        await tx.notification.deleteMany({
          where: {
            id: invitation.notificationId,
            receiverId: userId,
          },
        });
      }
    });

    await this.notificationsService.create({
      receiverId: invitation.senderId,
      senderId: userId,
      type: typeOfNotification.COMMAND_CHAT_INVITE_ACCEPTED,
      category: NotificationCategory.PROJECT,
      priority: NotificationPriority.MEDIUM,
      url: '/profile/chat?mode=groups',
      projectId: invitation.group.projectId ?? undefined,
      message: `${invitation.receiver.name} принял(а) приглашение в групповой чат «${invitation.group.name}»`,
    });

    this.chatSse.broadcastToRoom(this.roomKey(invitation.groupId), {
      type: 'member_joined',
      groupId: invitation.groupId,
      user: invitation.receiver,
    });

    this.chatSse.sendToUsers([invitation.senderId, userId], {
      type: 'command_chat_membership_updated',
      groupId: invitation.groupId,
    });

    return {
      success: true,
      groupId: invitation.groupId,
    };
  }

  // ============================================
  // ОТКЛОНИТЬ ПРИГЛАШЕНИЕ -> УВЕДОМЛЕНИЕ ТИМЛИДУ ОБ ОТКАЗЕ
  // ============================================
  async rejectInvitation(invitationId: string, userId: string) {
    const invitation = await this.prisma.commandChatInvitation.findUnique({
      where: { id: invitationId },
      include: {
        group: { select: { id: true, name: true, projectId: true } },
        receiver: { select: { id: true, name: true } },
      },
    });

    if (!invitation) {
      throw new NotFoundException('Приглашение не найдено');
    }

    if (invitation.receiverId !== userId) {
      throw new ForbiddenException('Вы не можете ответить на чужое приглашение');
    }

    if (invitation.status !== 'PENDING') {
      throw new BadRequestException('На это приглашение уже дан ответ');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.commandChatInvitation.update({
        where: { id: invitationId },
        data: {
          status: 'REJECTED',
          respondedAt: new Date(),
        },
      });

      if (invitation.notificationId) {
        await tx.notification.deleteMany({
          where: {
            id: invitation.notificationId,
            receiverId: userId,
          },
        });
      }
    });

    // Обязательное уведомление тимлиду об отказе
    await this.notificationsService.create({
      receiverId: invitation.senderId,
      senderId: userId,
      type: typeOfNotification.COMMAND_CHAT_INVITE_REJECTED,
      category: NotificationCategory.PROJECT,
      priority: NotificationPriority.HIGH,
      url: '/profile/chat?mode=groups',
      projectId: invitation.group.projectId ?? undefined,
      message: `${invitation.receiver.name} отклонил(а) приглашение в групповой чат «${invitation.group.name}»`,
    });

    this.chatSse.sendToUser(invitation.senderId, {
      type: 'command_chat_invite_rejected',
      groupId: invitation.groupId,
      userId,
    });

    return {
      success: true,
      groupId: invitation.groupId,
    };
  }

  // ============================================
  // УПРАВЛЕНИЕ ГРУППОЙ / УЧАСТНИКАМИ
  // ============================================
  async leaveGroup(groupId: string, userId: string) {
    const member = await this.ensureMember(groupId, userId);

    const group = await this.prisma.commandChatGroup.findUnique({
      where: { id: groupId },
      select: { teamleadId: true },
    });
    if (!group) throw new NotFoundException('Группа не найдена');

    if (group.teamleadId === userId || member.role === 'TEAMLEAD') {
      throw new ForbiddenException(
        'Создатель группы не может выйти — вы можете удалить группу',
      );
    }

    await this.prisma.commandChatMember.delete({
      where: { groupId_userId: { groupId, userId } },
    });

    this.chatSse.broadcastToRoom(this.roomKey(groupId), {
      type: 'member_left',
      groupId,
      userId,
    });

    return { success: true };
  }

  async removeMember(groupId: string, memberUserId: string, teamleadId: string) {
    await this.ensureTeamlead(teamleadId);

    const group = await this.prisma.commandChatGroup.findUnique({
      where: { id: groupId },
      select: { id: true, teamleadId: true },
    });
    if (!group) throw new NotFoundException('Группа не найдена');
    if (group.teamleadId !== teamleadId) {
      throw new ForbiddenException('Только создатель группы может удалять участников');
    }
    if (memberUserId === teamleadId) {
      throw new BadRequestException('Нельзя удалить самого себя из группы');
    }

    await this.prisma.commandChatMember.deleteMany({
      where: { groupId, userId: memberUserId },
    });

    this.chatSse.broadcastToRoom(this.roomKey(groupId), {
      type: 'member_left',
      groupId,
      userId: memberUserId,
    });

    this.chatSse.sendToUser(memberUserId, {
      type: 'command_chat_removed',
      groupId,
    });

    return { success: true };
  }

  async deleteGroup(groupId: string, teamleadId: string) {
    await this.ensureTeamlead(teamleadId);

    const group = await this.prisma.commandChatGroup.findUnique({
      where: { id: groupId },
      include: {
        members: { select: { userId: true } },
        messages: {
          where: {
            OR: [
              { imagePublicId: { not: null } },
              { filePublicId: { not: null } },
            ],
          },
          select: { imagePublicId: true, filePublicId: true },
        },
      },
    });

    if (!group) throw new NotFoundException('Групповой чат не найден');
    if (group.teamleadId !== teamleadId) {
      throw new ForbiddenException('Удалить группу может только её создатель');
    }

    for (const msg of group.messages) {
      if (msg.imagePublicId) {
        await this.cloudinaryService.deleteImage(msg.imagePublicId);
      }
      if (msg.filePublicId) {
        await this.cloudinaryService.deleteRawFile(msg.filePublicId);
      }
    }

    await this.prisma.commandChatGroup.delete({ where: { id: groupId } });

    this.chatSse.broadcastToRoom(this.roomKey(groupId), {
      type: 'group_deleted',
      groupId,
    });

    return { success: true, groupId };
  }

  // ============================================
  // СООБЩЕНИЯ
  // ============================================
  async sendMessage(
    groupId: string,
    userId: string,
    text: string | null,
    image: Express.Multer.File | null,
    file: Express.Multer.File | null,
    replyToId?: string,
  ) {
    await this.ensureMember(groupId, userId);

    if (image && file) {
      throw new BadRequestException(
        'Нельзя прикрепить одновременно изображение и файл',
      );
    }

    const trimmedText = text?.trim() || null;
    if (!trimmedText && !image && !file) {
      throw new BadRequestException(
        'Сообщение должно содержать текст, изображение или файл',
      );
    }

    if (trimmedText && trimmedText.length > 2000) {
      throw new BadRequestException(
        'Сообщение не должно превышать 2000 символов',
      );
    }

    if (file) {
      if (!ALLOWED_FILE_MIME_TYPES.includes(file.mimetype)) {
        throw new BadRequestException(
          'Разрешены только PDF, DOCX, XLSX, TXT и ZIP файлы',
        );
      }
      if (file.size > MAX_CHAT_FILE_SIZE) {
        throw new BadRequestException('Файл не должен превышать 5 МБ');
      }
    }

    if (replyToId) {
      const original = await this.prisma.commandChatMessage.findUnique({
        where: { id: replyToId },
        select: { groupId: true },
      });
      if (!original) {
        throw new NotFoundException(
          'Сообщение, на которое вы отвечаете, не найдено',
        );
      }
      if (original.groupId !== groupId) {
        throw new BadRequestException('Сообщение принадлежит другой группе');
      }
    }

    let imageUrl: string | null = null;
    let imagePublicId: string | null = null;
    let fileUrl: string | null = null;
    let filePublicId: string | null = null;
    let fileName: string | null = null;
    let fileSize: number | null = null;
    let fileMimeType: string | null = null;
    let type: ProjectMessageType = 'TEXT';

    if (image) {
      const uploaded = await this.cloudinaryService.uploadChatImage(
        image,
        `command_${groupId}`,
      );
      imageUrl = uploaded.url;
      imagePublicId = uploaded.publicId;
      type = 'IMAGE';
    }

    if (file) {
      const uploaded = await this.cloudinaryService.uploadChatFile(
        file,
        `command_${groupId}`,
      );
      fileUrl = uploaded.url;
      filePublicId = uploaded.publicId;
      fileName = file.originalname;
      fileSize = file.size;
      fileMimeType = file.mimetype;
      type = 'FILE';
    }

    const message = await this.prisma.commandChatMessage.create({
      data: {
        groupId,
        authorId: userId,
        text: trimmedText,
        type,
        imageUrl,
        imagePublicId,
        fileUrl,
        filePublicId,
        fileName,
        fileSize,
        fileMimeType,
        replyToId: replyToId ?? null,
      },
      include: {
        author: { select: { id: true, name: true, avatar: true, role: true } },
        replyTo: {
          select: {
            id: true,
            text: true,
            type: true,
            author: { select: { name: true } },
          },
        },
      },
    });

    await this.prisma.commandChatGroup.update({
      where: { id: groupId },
      data: { updatedAt: new Date() },
    });

    const response = {
      id: message.id,
      type: message.type,
      text: message.text,
      imageUrl: message.imageUrl,
      fileUrl: message.fileUrl,
      fileName: message.fileName,
      fileSize: message.fileSize,
      fileMimeType: message.fileMimeType,
      groupId: message.groupId,
      authorId: message.authorId,
      createdAt: message.createdAt,
      updatedAt: message.updatedAt,
      author: message.author,
      replyTo: message.replyTo
        ? {
            id: message.replyTo.id,
            text: message.replyTo.text,
            type: message.replyTo.type,
            authorName: message.replyTo.author.name,
          }
        : null,
      reactions: [],
    };

    this.chatSse.broadcastToRoom(this.roomKey(groupId), {
      type: 'new_message',
      message: response,
    });

    return response;
  }

  async chatHistory(
    groupId: string,
    userId: string,
    limit: number = 50,
    cursor?: string,
  ) {
    await this.ensureMember(groupId, userId);

    const safeLimit = Math.min(Math.max(limit || 50, 1), 100);
    const where: any = { groupId };
    if (cursor) where.id = { lt: cursor };

    const messages = await this.prisma.commandChatMessage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: safeLimit,
      include: {
        author: {
          select: { id: true, name: true, avatar: true, role: true },
        },
        replyTo: {
          select: {
            id: true,
            text: true,
            type: true,
            author: { select: { name: true } },
          },
        },
        reactions: {
          select: { emoji: true, userId: true },
        },
      },
    });

    const formatted = messages.map((m) => {
      const reactionsMap = new Map<
        string,
        { count: number; reactedByMe: boolean }
      >();

      for (const reaction of m.reactions) {
        const existing = reactionsMap.get(reaction.emoji);
        if (existing) {
          existing.count += 1;
          if (reaction.userId === userId) {
            existing.reactedByMe = true;
          }
        } else {
          reactionsMap.set(reaction.emoji, {
            count: 1,
            reactedByMe: reaction.userId === userId,
          });
        }
      }

      const reactions = Array.from(reactionsMap.entries()).map(
        ([emoji, data]) => ({
          emoji,
          count: data.count,
          reactedByMe: data.reactedByMe,
        }),
      );

      return {
        id: m.id,
        type: m.type,
        text: m.text,
        imageUrl: m.imageUrl,
        fileUrl: m.fileUrl,
        fileName: m.fileName,
        fileSize: m.fileSize,
        fileMimeType: m.fileMimeType,
        groupId: m.groupId,
        authorId: m.authorId,
        createdAt: m.createdAt,
        updatedAt: m.updatedAt,
        author: m.author,
        replyTo: m.replyTo
          ? {
              id: m.replyTo.id,
              text: m.replyTo.text,
              type: m.replyTo.type,
              authorName: m.replyTo.author.name,
            }
          : null,
        reactions,
      };
    });

    return {
      messages: formatted.reverse(),
      nextCursor:
        messages.length === safeLimit
          ? messages[messages.length - 1]?.id
          : undefined,
    };
  }

  async updateMessage(messageId: string, userId: string, content: string) {
    if (!content?.trim()) {
      throw new BadRequestException('Сообщение не может быть пустым');
    }
    if (content.length > 2000) {
      throw new BadRequestException(
        'Сообщение не должно превышать 2000 символов',
      );
    }

    const message = await this.prisma.commandChatMessage.findUnique({
      where: { id: messageId },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');
    if (message.authorId !== userId) {
      throw new ForbiddenException(
        'Вы можете редактировать только свои сообщения',
      );
    }

    await this.ensureMember(message.groupId, userId);

    const hoursSinceCreated =
      (Date.now() - message.createdAt.getTime()) / (1000 * 60 * 60);
    if (hoursSinceCreated > 24) {
      throw new ForbiddenException(
        'Нельзя редактировать сообщения старше 24 часов',
      );
    }

    const updated = await this.prisma.commandChatMessage.update({
      where: { id: messageId },
      data: { text: content.trim(), updatedAt: new Date() },
      include: {
        author: { select: { id: true, name: true, avatar: true, role: true } },
        replyTo: {
          select: {
            id: true,
            text: true,
            type: true,
            author: { select: { name: true } },
          },
        },
      },
    });

    const response = {
      id: updated.id,
      type: updated.type,
      text: updated.text,
      imageUrl: updated.imageUrl,
      fileUrl: updated.fileUrl,
      fileName: updated.fileName,
      fileSize: updated.fileSize,
      fileMimeType: updated.fileMimeType,
      groupId: updated.groupId,
      authorId: updated.authorId,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
      author: updated.author,
      replyTo: updated.replyTo
        ? {
            id: updated.replyTo.id,
            text: updated.replyTo.text,
            type: updated.replyTo.type,
            authorName: updated.replyTo.author.name,
          }
        : null,
    };

    this.chatSse.broadcastToRoom(this.roomKey(updated.groupId), {
      type: 'message_updated',
      message: response,
    });

    return response;
  }

  async deleteMessage(messageId: string, userId: string, userRole: string) {
    const message = await this.prisma.commandChatMessage.findUnique({
      where: { id: messageId },
      include: { group: { select: { teamleadId: true } } },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');

    await this.ensureMember(message.groupId, userId);

    const isAuthor = message.authorId === userId;
    const isTeamlead = message.group.teamleadId === userId;
    const isAdmin = userRole === 'ADMIN';

    if (!isAuthor && !isTeamlead && !isAdmin) {
      throw new ForbiddenException('Нет прав на удаление');
    }

    if (message.type === 'IMAGE' && message.imagePublicId) {
      await this.cloudinaryService.deleteImage(message.imagePublicId);
    }
    if (message.type === 'FILE' && message.filePublicId) {
      await this.cloudinaryService.deleteRawFile(message.filePublicId);
    }

    await this.prisma.commandChatMessage.delete({ where: { id: messageId } });

    this.chatSse.broadcastToRoom(this.roomKey(message.groupId), {
      type: 'message_deleted',
      messageId,
    });

    return { success: true, messageId };
  }

  async toggleReaction(messageId: string, userId: string, emoji: string) {
    const message = await this.prisma.commandChatMessage.findUnique({
      where: { id: messageId },
      select: { groupId: true },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');

    await this.ensureMember(message.groupId, userId);

    const existing = await this.prisma.commandChatReaction.findUnique({
      where: { messageId_userId_emoji: { messageId, userId, emoji } },
    });

    if (existing) {
      await this.prisma.commandChatReaction.delete({
        where: { id: existing.id },
      });
    } else {
      await this.prisma.commandChatReaction.create({
        data: { messageId, userId, emoji },
      });
    }

    const allReactions = await this.prisma.commandChatReaction.findMany({
      where: { messageId },
      select: { emoji: true, userId: true },
    });

    const grouped = allReactions.reduce<Record<string, string[]>>((acc, r) => {
      (acc[r.emoji] ??= []).push(r.userId);
      return acc;
    }, {});

    const summary = Object.entries(grouped).map(([emojiKey, userIds]) => ({
      emoji: emojiKey,
      userIds,
    }));

    this.chatSse.broadcastToRoom(this.roomKey(message.groupId), {
      type: 'reaction_updated',
      messageId,
      reactions: summary,
    });

    return { success: true };
  }

  async pinMessage(messageId: string, userId: string) {
    const message = await this.prisma.commandChatMessage.findUnique({
      where: { id: messageId },
      select: { id: true, groupId: true },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');

    await this.checkPinPermission(userId, message.groupId);

    await this.prisma.commandChatMessage.updateMany({
      where: { groupId: message.groupId, isPinned: true },
      data: { isPinned: false, pinnedAt: null, pinnedBy: null },
    });

    const pinned = await this.prisma.commandChatMessage.update({
      where: { id: messageId },
      data: { isPinned: true, pinnedAt: new Date(), pinnedBy: userId },
      include: {
        author: { select: { id: true, name: true, avatar: true, role: true } },
      },
    });

    this.chatSse.broadcastToRoom(this.roomKey(message.groupId), {
      type: 'pin_updated',
      groupId: message.groupId,
    });

    return pinned;
  }

  async unpinMessage(messageId: string, userId: string) {
    const message = await this.prisma.commandChatMessage.findUnique({
      where: { id: messageId },
      select: { id: true, groupId: true, isPinned: true },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');
    if (!message.isPinned) {
      throw new BadRequestException('Сообщение не закреплено');
    }

    await this.checkPinPermission(userId, message.groupId);

    const unpinned = await this.prisma.commandChatMessage.update({
      where: { id: messageId },
      data: { isPinned: false, pinnedAt: null, pinnedBy: null },
    });

    this.chatSse.broadcastToRoom(this.roomKey(message.groupId), {
      type: 'pin_updated',
      groupId: message.groupId,
    });

    return unpinned;
  }

  async getPinnedMessage(groupId: string, userId: string) {
    await this.ensureMember(groupId, userId);

    return this.prisma.commandChatMessage.findFirst({
      where: { groupId, isPinned: true },
      include: {
        author: { select: { id: true, name: true, avatar: true, role: true } },
      },
    });
  }

  private async checkPinPermission(userId: string, groupId: string) {
    const member = await this.ensureMember(groupId, userId);
    if (member.role !== 'TEAMLEAD') {
      throw new ForbiddenException(
        'Только тимлид группы может закреплять и откреплять сообщения',
      );
    }
  }
}
