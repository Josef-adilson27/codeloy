import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ProjectMessageType, TeamInvitation, TeamMemberRole } from '@prisma/client';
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
import { CreateTeamDto, UpdateTeamDto } from './dto/teams.dto';

export interface SanitizedUser {
  id: string;
  name: string;
  avatar: string | null;
  role: string;
  specialization: string | null;
  level: string;
}

const toUserBrief = (user: any): SanitizedUser => ({
  id: user?.id ?? '',
  name: user?.name ?? 'Пользователь',
  avatar: user?.avatar ?? null,
  role: user?.role ?? 'DEVELOPER',
  specialization: user?.specialization ?? null,
  level: user?.level ?? 'JUNIOR',
});

@Injectable()
export class TeamsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly chatSse: ChatSseService,
    private readonly cloudinaryService: CloudinaryService,
    private readonly notificationsService: NotificationsService,
  ) {}

  roomKey(teamId: string): string {
    return `team_chat:${teamId}`;
  }

  async ensureMember(teamId: string, userId: string) {
    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
      select: { id: true, name: true, ownerId: true },
    });

    if (!team) {
      throw new NotFoundException('Команда не найдена');
    }

    const member = await this.prisma.teamMember.findUnique({
      where: { teamId_userId: { teamId, userId } },
      select: { id: true, role: true, userId: true, teamId: true },
    });

    if (!member) {
      throw new ForbiddenException('Вы не являетесь участником этой команды');
    }

    return { team, member };
  }

  private async ensureManager(teamId: string, userId: string) {
    const { team, member } = await this.ensureMember(teamId, userId);
    const isManager =
      team.ownerId === userId ||
      member.role === TeamMemberRole.OWNER ||
      member.role === TeamMemberRole.ADMIN;

    if (!isManager) {
      throw new ForbiddenException(
        'Управлять составом и настройками команды может только её владелец или администратор',
      );
    }

    return { team, member };
  }

  // ============================================
  // ПОИСК ПОЛЬЗОВАТЕЛЕЙ ДЛЯ ПРИГЛАШЕНИЯ В КОМАНДУ
  // ============================================
  async searchUsersForInvite(
    currentUserId: string,
    query?: string,
    teamId?: string,
  ) {
    if (teamId) {
      await this.ensureManager(teamId, currentUserId);
    }

    const trimmed = query?.trim();
    const users = await this.prisma.user.findMany({
      where: {
        id: { not: currentUserId },
        deletedAt: null,
        ...(trimmed
          ? {
              OR: [
                { name: { contains: trimmed, mode: 'insensitive' } },
                { specialization: { contains: trimmed, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      select: {
        id: true,
        name: true,
        avatar: true,
        role: true,
        specialization: true,
        level: true,
      },
      take: 50,
    });

    let memberSet = new Set<string>();
    let pendingSet = new Set<string>();

    if (teamId) {
      const [members, pendingInvites] = await Promise.all([
        this.prisma.teamMember.findMany({
          where: { teamId },
          select: { userId: true },
        }),
        this.prisma.teamInvitation.findMany({
          where: { teamId, status: 'PENDING' },
          select: { inviteeId: true },
        }),
      ]);

      memberSet = new Set(members.map((m) => m.userId));
      pendingSet = new Set(pendingInvites.map((i) => i.inviteeId));
    }

    return users
      .map((u) => ({
        ...toUserBrief(u),
        memberStatus: memberSet.has(u.id)
          ? ('MEMBER' as const)
          : pendingSet.has(u.id)
            ? ('PENDING' as const)
            : null,
      }))
      .sort((a, b) => a.name.localeCompare(b.name, 'ru'))
      .slice(0, 25);
  }

  // ============================================
  // СОЗДАНИЕ КОМАНДЫ
  // ============================================
  async createTeam(userId: string, dto: CreateTeamDto) {
    const owner = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        avatar: true,
        role: true,
        specialization: true,
        level: true,
      },
    });

    if (!owner) {
      throw new NotFoundException('Пользователь не найден');
    }

    if (owner.role !== 'TEAMLEAD') {
      throw new ForbiddenException('Создавать команды может только тимлид');
    }

    const name = dto.name.trim();
    if (name.length < 2) {
      throw new BadRequestException(
        'Название команды должно содержать минимум 2 символа',
      );
    }

    const team = await this.prisma.$transaction(async (tx) => {
      const created = await tx.team.create({
        data: {
          name,
          description: dto.description?.trim() || null,
          ownerId: userId,
        },
      });

      await tx.teamMember.create({
        data: {
          teamId: created.id,
          userId,
          role: TeamMemberRole.OWNER,
        },
      });

      return created;
    });

    const uniqueInvitees = Array.from(
      new Set((dto.inviteeIds ?? []).filter((id) => id && id !== userId)),
    );

    if (uniqueInvitees.length > 0) {
      await this.dispatchInvitations(team.id, owner, uniqueInvitees);
    }

    return this.getTeamById(team.id, userId);
  }

  // ============================================
  // СПИСОК КОМАНД ТЕКУЩЕГО ПОЛЬЗОВАТЕЛЯ
  // ============================================
  async getMyTeams(userId: string) {
    const memberships = await this.prisma.teamMember.findMany({
      where: { userId },
      include: {
        team: {
          include: {
            owner: {
              select: {
                id: true,
                name: true,
                avatar: true,
                role: true,
                specialization: true,
                level: true,
              },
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
                    level: true,
                  },
                },
              },
            },
            _count: {
              select: {
                members: true,
                invitations: { where: { status: 'PENDING' } },
                messages: true,
              },
            },
          },
        },
      },
    });

    const teams = await Promise.all(
      memberships
        .filter((m) => Boolean(m.team))
        .map(async (m) => {
          const t = m.team;
          const lastMessage = await this.prisma.teamMessage.findFirst({
            where: { teamId: t.id },
            orderBy: { createdAt: 'desc' },
            include: {
              author: { select: { id: true, name: true } },
            },
          });

          const membersList = Array.isArray(t.members) ? t.members : [];
          const sortedMembers = [...membersList].sort((a, b) => {
            if (a.role === 'OWNER' && b.role !== 'OWNER') return -1;
            if (b.role === 'OWNER' && a.role !== 'OWNER') return 1;
            return (
              new Date(a.joinedAt).getTime() - new Date(b.joinedAt).getTime()
            );
          });

          const authorName = lastMessage?.author?.name ?? 'Участник';
          const formattedLastMessage = lastMessage
            ? lastMessage.text
              ? `${authorName}: ${lastMessage.text.substring(0, 60)}`
              : `${authorName}: Вложение`
            : null;

          return {
            id: t.id,
            name: t.name,
            description: t.description ?? null,
            ownerId: t.ownerId,
            owner: toUserBrief(t.owner),
            myRole: m.role,
            membersCount: t._count?.members ?? sortedMembers.length,
            pendingInvitationsCount: t._count?.invitations ?? 0,
            messagesCount: t._count?.messages ?? 0,
            members: sortedMembers.map((member) => ({
              id: member.id,
              userId: member.userId,
              role: member.role,
              joinedAt: member.joinedAt,
              user: toUserBrief(member.user),
            })),
            chat: {
              lastMessage: formattedLastMessage,
              lastMessageAuthor: lastMessage?.author?.name ?? null,
              lastMessageText: lastMessage
                ? lastMessage.text || 'Вложение'
                : null,
              lastMessageTime: lastMessage?.createdAt
                ? new Date(lastMessage.createdAt).toISOString()
                : null,
            },
            createdAt: t.createdAt,
            updatedAt: t.updatedAt,
          };
        }),
    );

    teams.sort((a, b) => {
      const aTime = new Date(a.chat.lastMessageTime || a.updatedAt).getTime();
      const bTime = new Date(b.chat.lastMessageTime || b.updatedAt).getTime();
      return bTime - aTime;
    });

    return teams;
  }

  // ============================================
  // ДЕТАЛЬНАЯ СТРАНИЦА КОМАНДЫ
  // ============================================
  async getTeamById(teamId: string, userId: string) {
    const { member } = await this.ensureMember(teamId, userId);

    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
            specialization: true,
            level: true,
          },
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
                level: true,
              },
            },
          },
        },
        invitations: {
          where: { status: 'PENDING' },
          include: {
            invitee: {
              select: {
                id: true,
                name: true,
                avatar: true,
                role: true,
                specialization: true,
                level: true,
              },
            },
            inviter: {
              select: {
                id: true,
                name: true,
                avatar: true,
                role: true,
                specialization: true,
                level: true,
              },
            },
          },
        },
        _count: {
          select: {
            members: true,
            invitations: { where: { status: 'PENDING' } },
            messages: true,
          },
        },
      },
    });

    if (!team) {
      throw new NotFoundException('Команда не найдена');
    }

    const lastMessage = await this.prisma.teamMessage.findFirst({
      where: { teamId },
      orderBy: { createdAt: 'desc' },
      include: { author: { select: { name: true } } },
    });

    const isManager =
      team.ownerId === userId ||
      member.role === TeamMemberRole.OWNER ||
      member.role === TeamMemberRole.ADMIN;

    const sortedMembers = [...(team.members || [])].sort((a, b) => {
      if (a.role === 'OWNER' && b.role !== 'OWNER') return -1;
      if (b.role === 'OWNER' && a.role !== 'OWNER') return 1;
      return new Date(a.joinedAt).getTime() - new Date(b.joinedAt).getTime();
    });

    const pendingInvites = isManager
      ? [...(team.invitations || [])]
          .filter((inv) => inv.status === 'PENDING')
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          )
          .map((inv) => ({
            id: inv.id,
            teamId: inv.teamId,
            inviterId: inv.inviterId,
            inviteeId: inv.inviteeId,
            status: inv.status,
            message: inv.message ?? null,
            createdAt: inv.createdAt,
            invitee: toUserBrief(inv.invitee),
            inviter: toUserBrief(inv.inviter),
          }))
      : [];

    const authorName = lastMessage?.author?.name ?? 'Участник';
    const formattedLastMessage = lastMessage
      ? lastMessage.text
        ? `${authorName}: ${lastMessage.text.substring(0, 60)}`
        : `${authorName}: Вложение`
      : null;

    const memberUserIds = sortedMembers.map((m) => m.userId);
    const [ownedProjects, participations] = await Promise.all([
      this.prisma.project.findMany({
        where: { teamleadId: team.ownerId },
        include: {
          participants: { select: { userId: true, status: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      memberUserIds.length > 0
        ? this.prisma.projectParticipant.findMany({
            where: { userId: { in: memberUserIds } },
            include: {
              project: {
                include: {
                  participants: { select: { userId: true, status: true } },
                },
              },
            },
          })
        : Promise.resolve([]),
    ]);

    const memberIdSet = new Set(memberUserIds);
    const projectMap = new Map<string, any>();

    for (const proj of ownedProjects) {
      if (proj) projectMap.set(proj.id, proj);
    }

    for (const participation of participations) {
      const proj = participation?.project;
      if (!proj || projectMap.has(proj.id)) continue;
      const participants = Array.isArray(proj.participants)
        ? proj.participants
        : [];
      const overlapCount = new Set(
        participants
          .map((p: any) => p.userId)
          .filter((uid: string) => memberIdSet.has(uid)),
      ).size;

      if (proj.teamleadId === team.ownerId || overlapCount >= 2) {
        projectMap.set(proj.id, proj);
      }
    }

    const teamProjects = Array.from(projectMap.values())
      .sort((a, b) => {
        const aRank = a.status === 'ACTIVE' || a.status === 'PAUSED' ? 0 : 1;
        const bRank = b.status === 'ACTIVE' || b.status === 'PAUSED' ? 0 : 1;
        if (aRank !== bRank) return aRank - bRank;
        return (
          new Date(b.updatedAt || b.createdAt).getTime() -
          new Date(a.updatedAt || a.createdAt).getTime()
        );
      })
      .map((proj) => ({
        id: proj.id,
        name: proj.name,
        description: proj.description ?? null,
        status: proj.status,
        area: proj.area ?? '',
        techStack: Array.isArray(proj.techStack) ? proj.techStack : [],
        progress: Number(proj.progress ?? 0),
        tasksTotal: Number(proj.tasksTotal ?? 0),
        tasksCompleted: Number(proj.tasksCompleted ?? 0),
        currentTeamCount: Array.isArray(proj.participants)
          ? proj.participants.length
          : Number(proj.currentTeamCount ?? 0),
        maxTeamCount: Number(proj.maxTeamCount ?? 0),
        teamleadId: proj.teamleadId,
        rating: Number(proj.rating ?? 0),
        startedAt: proj.startedAt ?? null,
        completedAt: proj.completedAt ?? null,
        createdAt: proj.createdAt,
      }));

    return {
      id: team.id,
      name: team.name,
      description: team.description ?? null,
      ownerId: team.ownerId,
      owner: toUserBrief(team.owner),
      myRole: member.role,
      membersCount: team._count?.members ?? sortedMembers.length,
      pendingInvitationsCount: team._count?.invitations ?? pendingInvites.length,
      messagesCount: team._count?.messages ?? 0,
      members: sortedMembers.map((m) => ({
        id: m.id,
        userId: m.userId,
        role: m.role,
        joinedAt: m.joinedAt,
        user: toUserBrief(m.user),
      })),
      pendingInvitations: pendingInvites,
      projects: teamProjects,
      chat: {
        lastMessage: formattedLastMessage,
        lastMessageAuthor: lastMessage?.author?.name ?? null,
        lastMessageText: lastMessage ? lastMessage.text || 'Вложение' : null,
        lastMessageTime: lastMessage?.createdAt
          ? new Date(lastMessage.createdAt).toISOString()
          : null,
      },
      createdAt: team.createdAt,
      updatedAt: team.updatedAt,
    };
  }

  // ============================================
  // ОБНОВЛЕНИЕ И УДАЛЕНИЕ КОМАНДЫ
  // ============================================
  async updateTeam(teamId: string, userId: string, dto: UpdateTeamDto) {
    await this.ensureManager(teamId, userId);

    const data: Record<string, any> = {};
    if (dto.name !== undefined) {
      const trimmed = dto.name.trim();
      if (trimmed.length < 2) {
        throw new BadRequestException(
          'Название команды должно содержать минимум 2 символа',
        );
      }
      data.name = trimmed;
    }
    if (dto.description !== undefined) {
      data.description = dto.description.trim() || null;
    }

    await this.prisma.team.update({
      where: { id: teamId },
      data,
    });

    this.chatSse.broadcastToRoom(this.roomKey(teamId), {
      type: 'team_updated',
      teamId,
    });

    return this.getTeamById(teamId, userId);
  }

  async deleteTeam(teamId: string, userId: string) {
    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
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

    if (!team) {
      throw new NotFoundException('Команда не найдена');
    }

    if (team.ownerId !== userId) {
      throw new ForbiddenException('Удалить команду может только её владелец');
    }

    for (const msg of team.messages || []) {
      if (msg.imagePublicId) {
        await this.cloudinaryService.deleteImage(msg.imagePublicId);
      }
      if (msg.filePublicId) {
        await this.cloudinaryService.deleteRawFile(msg.filePublicId);
      }
    }

    await this.prisma.$transaction(async (tx) => {
      const msgRows = await tx.teamMessage.findMany({
        where: { teamId },
        select: { id: true },
      });
      const msgIds = msgRows.map((m) => m.id);
      if (msgIds.length > 0) {
        await tx.teamMessageReaction.deleteMany({
          where: { messageId: { in: msgIds } },
        });
      }
      await tx.teamMessage.deleteMany({ where: { teamId } });
      await tx.teamInvitation.deleteMany({ where: { teamId } });
      await tx.teamMember.deleteMany({ where: { teamId } });
      await tx.team.delete({ where: { id: teamId } });
    });

    this.chatSse.broadcastToRoom(this.roomKey(teamId), {
      type: 'team_deleted',
      teamId,
    });

    return { success: true, teamId };
  }

  // ============================================
  // ПРИГЛАШЕНИЯ В КОМАНДУ
  // ============================================
  async inviteMembers(
    teamId: string,
    inviterId: string,
    userIds: string[],
    customMessage?: string,
  ) {
    await this.ensureManager(teamId, inviterId);

    const inviter = await this.prisma.user.findUnique({
      where: { id: inviterId },
      select: { id: true, name: true },
    });

    if (!inviter) {
      throw new NotFoundException('Пользователь не найден');
    }

    const uniqueIds = Array.from(
      new Set(userIds.filter((id) => id && id !== inviterId)),
    );

    if (uniqueIds.length === 0) {
      throw new BadRequestException('Выберите хотя бы одного пользователя');
    }

    const result = await this.dispatchInvitations(
      teamId,
      inviter,
      uniqueIds,
      customMessage,
    );

    this.chatSse.broadcastToRoom(this.roomKey(teamId), {
      type: 'invitations_updated',
      teamId,
    });

    return result;
  }

  private async dispatchInvitations(
    teamId: string,
    inviter: { id: string; name: string },
    targetUserIds: string[],
    customMessage?: string,
  ) {
    const team = await this.prisma.team.findUnique({
      where: { id: teamId },
      select: { id: true, name: true },
    });
    if (!team) throw new NotFoundException('Команда не найдена');

    const [validUsers, existingMembers, existingPending] = await Promise.all([
      this.prisma.user.findMany({
        where: { id: { in: targetUserIds }, deletedAt: null },
        select: { id: true, name: true, avatar: true, role: true },
      }),
      this.prisma.teamMember.findMany({
        where: { teamId, userId: { in: targetUserIds } },
        select: { userId: true },
      }),
      this.prisma.teamInvitation.findMany({
        where: {
          teamId,
          inviteeId: { in: targetUserIds },
          status: 'PENDING',
        },
        select: { inviteeId: true },
      }),
    ]);

    const memberSet = new Set(existingMembers.map((m) => m.userId));
    const pendingSet = new Set(existingPending.map((p) => p.inviteeId));

    const toInvite = validUsers.filter(
      (u) => !memberSet.has(u.id) && !pendingSet.has(u.id),
    );

    const inviteText =
      customMessage?.trim() ||
      `${inviter.name} приглашает вас присоединиться к команде «${team.name}»`;

    const createdInvitations: TeamInvitation[] = [];

    for (const invitee of toInvite) {
      const notification = await this.notificationsService.create({
        receiverId: invitee.id,
        senderId: inviter.id,
        type: typeOfNotification.TEAM_INVITE,
        category: NotificationCategory.PROJECT,
        priority: NotificationPriority.HIGH,
        url: '/profile/teams',
        message: inviteText,
      });

      const invitation = await this.prisma.teamInvitation.upsert({
        where: {
          teamId_inviteeId: {
            teamId,
            inviteeId: invitee.id,
          },
        },
        update: {
          inviterId: inviter.id,
          status: 'PENDING',
          notificationId: notification.id,
          message: inviteText,
          respondedAt: null,
          createdAt: new Date(),
        },
        create: {
          teamId,
          inviterId: inviter.id,
          inviteeId: invitee.id,
          status: 'PENDING',
          notificationId: notification.id,
          message: inviteText,
        },
      });

      createdInvitations.push(invitation);

      this.chatSse.sendToUser(invitee.id, {
        type: 'team_invite',
        teamId,
        invitationId: invitation.id,
      });
    }

    return {
      invitedCount: createdInvitations.length,
      skippedCount: targetUserIds.length - createdInvitations.length,
      invitations: createdInvitations,
    };
  }

  async getPendingInvitations(userId: string) {
    const invitations = await this.prisma.teamInvitation.findMany({
      where: {
        inviteeId: userId,
        status: 'PENDING',
      },
      include: {
        team: {
          include: {
            owner: {
              select: {
                id: true,
                name: true,
                avatar: true,
                role: true,
                specialization: true,
                level: true,
              },
            },
            _count: { select: { members: true } },
          },
        },
        inviter: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
            specialization: true,
            level: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return invitations
      .filter((inv) => Boolean(inv.team))
      .map((inv) => ({
        id: inv.id,
        teamId: inv.teamId,
        inviterId: inv.inviterId,
        inviteeId: inv.inviteeId,
        status: inv.status,
        message: inv.message ?? null,
        createdAt: inv.createdAt,
        team: {
          id: inv.team.id,
          name: inv.team.name,
          description: inv.team.description ?? null,
          membersCount: inv.team._count?.members ?? 0,
          owner: toUserBrief(inv.team.owner),
        },
        inviter: toUserBrief(inv.inviter),
      }));
  }

  async cancelInvitation(
    teamId: string,
    invitationId: string,
    userId: string,
  ) {
    await this.ensureManager(teamId, userId);

    const invitation = await this.prisma.teamInvitation.findUnique({
      where: { id: invitationId },
    });

    if (!invitation || invitation.teamId !== teamId) {
      throw new NotFoundException('Приглашение не найдено');
    }

    if (invitation.status !== 'PENDING') {
      throw new BadRequestException('Можно отозвать только ожидающее приглашение');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.teamInvitation.delete({ where: { id: invitationId } });
      if (invitation.notificationId) {
        await tx.notification.deleteMany({
          where: {
            id: invitation.notificationId,
            receiverId: invitation.inviteeId,
          },
        });
      }
    });

    this.chatSse.broadcastToRoom(this.roomKey(teamId), {
      type: 'invitations_updated',
      teamId,
    });

    this.chatSse.sendToUser(invitation.inviteeId, {
      type: 'team_invitation_cancelled',
      teamId,
      invitationId,
    });

    return { success: true };
  }

  async acceptInvitation(invitationId: string, userId: string) {
    const invitation = await this.prisma.teamInvitation.findUnique({
      where: { id: invitationId },
      include: {
        team: { select: { id: true, name: true } },
        invitee: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
            specialization: true,
            level: true,
          },
        },
      },
    });

    if (!invitation) {
      throw new NotFoundException('Приглашение не найдено');
    }

    if (invitation.inviteeId !== userId) {
      throw new ForbiddenException('Вы не можете ответить на чужое приглашение');
    }

    if (invitation.status !== 'PENDING') {
      throw new BadRequestException('На это приглашение уже дан ответ');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.teamMember.upsert({
        where: {
          teamId_userId: {
            teamId: invitation.teamId,
            userId,
          },
        },
        update: {},
        create: {
          teamId: invitation.teamId,
          userId,
          role: TeamMemberRole.MEMBER,
        },
      });

      await tx.teamInvitation.update({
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

    const teamName = invitation.team?.name ?? 'Команда';
    const inviteeName = invitation.invitee?.name ?? 'Участник';

    await this.notificationsService.create({
      receiverId: invitation.inviterId,
      senderId: userId,
      type: typeOfNotification.TEAM_INVITE_ACCEPTED,
      category: NotificationCategory.PROJECT,
      priority: NotificationPriority.MEDIUM,
      url: `/profile/teams/${invitation.teamId}`,
      message: `${inviteeName} принял(а) приглашение в команду «${teamName}»`,
    });

    this.chatSse.broadcastToRoom(this.roomKey(invitation.teamId), {
      type: 'member_joined',
      teamId: invitation.teamId,
      user: toUserBrief(invitation.invitee),
    });

    this.chatSse.sendToUsers([invitation.inviterId, userId], {
      type: 'team_membership_updated',
      teamId: invitation.teamId,
    });

    return {
      success: true,
      teamId: invitation.teamId,
    };
  }

  async rejectInvitation(invitationId: string, userId: string) {
    const invitation = await this.prisma.teamInvitation.findUnique({
      where: { id: invitationId },
      include: {
        team: { select: { id: true, name: true } },
        invitee: { select: { id: true, name: true } },
      },
    });

    if (!invitation) {
      throw new NotFoundException('Приглашение не найдено');
    }

    if (invitation.inviteeId !== userId) {
      throw new ForbiddenException('Вы не можете ответить на чужое приглашение');
    }

    if (invitation.status !== 'PENDING') {
      throw new BadRequestException('На это приглашение уже дан ответ');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.teamInvitation.update({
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

    const teamName = invitation.team?.name ?? 'Команда';
    const inviteeName = invitation.invitee?.name ?? 'Пользователь';

    await this.notificationsService.create({
      receiverId: invitation.inviterId,
      senderId: userId,
      type: typeOfNotification.TEAM_INVITE_REJECTED,
      category: NotificationCategory.PROJECT,
      priority: NotificationPriority.HIGH,
      url: `/profile/teams/${invitation.teamId}`,
      message: `${inviteeName} отклонил(а) приглашение в команду «${teamName}»`,
    });

    this.chatSse.broadcastToRoom(this.roomKey(invitation.teamId), {
      type: 'invitations_updated',
      teamId: invitation.teamId,
    });

    this.chatSse.sendToUser(invitation.inviterId, {
      type: 'team_invite_rejected',
      teamId: invitation.teamId,
      userId,
    });

    return {
      success: true,
      teamId: invitation.teamId,
    };
  }

  // ============================================
  // УПРАВЛЕНИЕ УЧАСТНИКАМИ
  // ============================================
  async leaveTeam(teamId: string, userId: string, reason: string) {
    const cleanReason = reason?.trim();
    if (!cleanReason || cleanReason.length < 2) {
      throw new BadRequestException(
        'Укажите причину выхода из команды (минимум 2 символа)',
      );
    }

    const { team, member } = await this.ensureMember(teamId, userId);

    const leavingUser = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, role: true },
    });

    if (
      team.ownerId === userId ||
      member.role === TeamMemberRole.OWNER ||
      leavingUser?.role === 'TEAMLEAD'
    ) {
      throw new ForbiddenException(
        'Тимлид не может покинуть команду — вы можете удалить команду или управлять участниками',
      );
    }

    await this.prisma.teamMember.delete({
      where: { teamId_userId: { teamId, userId } },
    });

    await this.notificationsService.create({
      receiverId: team.ownerId,
      senderId: userId,
      type: typeOfNotification.TEAM_MEMBER_LEFT,
      category: NotificationCategory.PROJECT,
      priority: NotificationPriority.HIGH,
      url: `/profile/teams/${teamId}`,
      message: `${leavingUser?.name ?? 'Участник'} покинул(а) команду «${team.name}». Причина: ${cleanReason}`,
    });

    this.chatSse.broadcastToRoom(this.roomKey(teamId), {
      type: 'member_left',
      teamId,
      userId,
    });

    this.chatSse.sendToUser(team.ownerId, {
      type: 'team_membership_updated',
      teamId,
    });

    return { success: true };
  }

  async removeMember(
    teamId: string,
    memberUserId: string,
    requesterId: string,
    reason: string,
  ) {
    const cleanReason = reason?.trim();
    if (!cleanReason || cleanReason.length < 2) {
      throw new BadRequestException(
        'Укажите причину удаления участника (минимум 2 символа)',
      );
    }

    const { team } = await this.ensureManager(teamId, requesterId);

    if (memberUserId === requesterId || memberUserId === team.ownerId) {
      throw new BadRequestException(
        'Нельзя удалить владельца или самого себя из команды',
      );
    }

    const target = await this.prisma.teamMember.findUnique({
      where: { teamId_userId: { teamId, userId: memberUserId } },
    });

    if (!target) {
      throw new NotFoundException('Участник не найден в команде');
    }

    await this.prisma.teamMember.deleteMany({
      where: { teamId, userId: memberUserId },
    });

    await this.notificationsService.create({
      receiverId: memberUserId,
      senderId: requesterId,
      type: typeOfNotification.TEAM_MEMBER_KICKED,
      category: NotificationCategory.PROJECT,
      priority: NotificationPriority.HIGH,
      url: '/profile/teams',
      message: `Вас удалили из команды «${team.name}». Причина: ${cleanReason}`,
    });

    this.chatSse.broadcastToRoom(this.roomKey(teamId), {
      type: 'member_left',
      teamId,
      userId: memberUserId,
    });

    this.chatSse.sendToUser(memberUserId, {
      type: 'team_removed',
      teamId,
    });

    return { success: true };
  }

  // ============================================
  // ОБЩИЙ ЧАТ КОМАНДЫ
  // ============================================
  async sendMessage(
    teamId: string,
    userId: string,
    text: string | null,
    image: Express.Multer.File | null,
    file: Express.Multer.File | null,
    replyToId?: string,
  ) {
    await this.ensureMember(teamId, userId);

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
      const original = await this.prisma.teamMessage.findUnique({
        where: { id: replyToId },
        select: { teamId: true },
      });
      if (!original) {
        throw new NotFoundException(
          'Сообщение, на которое вы отвечаете, не найдено',
        );
      }
      if (original.teamId !== teamId) {
        throw new BadRequestException('Сообщение принадлежит другой команде');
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
        `team_${teamId}`,
      );
      imageUrl = uploaded.url;
      imagePublicId = uploaded.publicId;
      type = 'IMAGE';
    }

    if (file) {
      const uploaded = await this.cloudinaryService.uploadChatFile(
        file,
        `team_${teamId}`,
      );
      fileUrl = uploaded.url;
      filePublicId = uploaded.publicId;
      fileName = file.originalname;
      fileSize = file.size;
      fileMimeType = file.mimetype;
      type = 'FILE';
    }

    const message = await this.prisma.teamMessage.create({
      data: {
        teamId,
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
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
            specialization: true,
            level: true,
          },
        },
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

    await this.prisma.team.update({
      where: { id: teamId },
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
      teamId: message.teamId,
      authorId: message.authorId,
      createdAt: message.createdAt,
      updatedAt: message.updatedAt,
      author: toUserBrief(message.author),
      replyTo: message.replyTo
        ? {
            id: message.replyTo.id,
            text: message.replyTo.text,
            type: message.replyTo.type,
            authorName: message.replyTo.author?.name ?? 'Пользователь',
          }
        : null,
      reactions: [],
    };

    this.chatSse.broadcastToRoom(this.roomKey(teamId), {
      type: 'new_message',
      message: response,
    });

    return response;
  }

  async chatHistory(
    teamId: string,
    userId: string,
    limit = 50,
    cursor?: string,
  ) {
    await this.ensureMember(teamId, userId);

    const safeLimit = Math.min(Math.max(limit || 50, 1), 100);
    const where: any = { teamId };
    if (cursor) where.id = { lt: cursor };

    const messages = await this.prisma.teamMessage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: safeLimit,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
            specialization: true,
            level: true,
          },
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

      for (const reaction of m.reactions || []) {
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
        teamId: m.teamId,
        authorId: m.authorId,
        createdAt: m.createdAt,
        updatedAt: m.updatedAt,
        author: toUserBrief(m.author),
        replyTo: m.replyTo
          ? {
              id: m.replyTo.id,
              text: m.replyTo.text,
              type: m.replyTo.type,
              authorName: m.replyTo.author?.name ?? 'Пользователь',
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

    const message = await this.prisma.teamMessage.findUnique({
      where: { id: messageId },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');
    if (message.authorId !== userId) {
      throw new ForbiddenException(
        'Вы можете редактировать только свои сообщения',
      );
    }

    await this.ensureMember(message.teamId, userId);

    const hoursSinceCreated =
      (Date.now() - new Date(message.createdAt).getTime()) / (1000 * 60 * 60);
    if (hoursSinceCreated > 24) {
      throw new ForbiddenException(
        'Нельзя редактировать сообщения старше 24 часов',
      );
    }

    const updated = await this.prisma.teamMessage.update({
      where: { id: messageId },
      data: { text: content.trim(), updatedAt: new Date() },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
            specialization: true,
            level: true,
          },
        },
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
      teamId: updated.teamId,
      authorId: updated.authorId,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
      author: toUserBrief(updated.author),
      replyTo: updated.replyTo
        ? {
            id: updated.replyTo.id,
            text: updated.replyTo.text,
            type: updated.replyTo.type,
            authorName: updated.replyTo.author?.name ?? 'Пользователь',
          }
        : null,
    };

    this.chatSse.broadcastToRoom(this.roomKey(updated.teamId), {
      type: 'message_updated',
      message: response,
    });

    return response;
  }

  async deleteMessage(messageId: string, userId: string, userRole: string) {
    const message = await this.prisma.teamMessage.findUnique({
      where: { id: messageId },
      include: { team: { select: { ownerId: true } } },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');

    await this.ensureMember(message.teamId, userId);

    const isAuthor = message.authorId === userId;
    const isOwner = message.team?.ownerId === userId;
    const isAdmin = userRole === 'ADMIN';

    if (!isAuthor && !isOwner && !isAdmin) {
      throw new ForbiddenException('Нет прав на удаление');
    }

    if (message.type === 'IMAGE' && message.imagePublicId) {
      await this.cloudinaryService.deleteImage(message.imagePublicId);
    }
    if (message.type === 'FILE' && message.filePublicId) {
      await this.cloudinaryService.deleteRawFile(message.filePublicId);
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.teamMessageReaction.deleteMany({ where: { messageId } });
      await tx.teamMessage.delete({ where: { id: messageId } });
    });

    this.chatSse.broadcastToRoom(this.roomKey(message.teamId), {
      type: 'message_deleted',
      messageId,
    });

    return { success: true, messageId };
  }

  async toggleReaction(messageId: string, userId: string, emoji: string) {
    const message = await this.prisma.teamMessage.findUnique({
      where: { id: messageId },
      select: { teamId: true },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');

    await this.ensureMember(message.teamId, userId);

    const existing = await this.prisma.teamMessageReaction.findUnique({
      where: { messageId_userId_emoji: { messageId, userId, emoji } },
    });

    if (existing) {
      await this.prisma.teamMessageReaction.delete({
        where: { id: existing.id },
      });
    } else {
      await this.prisma.teamMessageReaction.create({
        data: { messageId, userId, emoji },
      });
    }

    const allReactions = await this.prisma.teamMessageReaction.findMany({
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

    this.chatSse.broadcastToRoom(this.roomKey(message.teamId), {
      type: 'reaction_updated',
      messageId,
      reactions: summary,
    });

    return { success: true };
  }

  async pinMessage(messageId: string, userId: string) {
    const message = await this.prisma.teamMessage.findUnique({
      where: { id: messageId },
      select: { id: true, teamId: true },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');

    await this.ensureManager(message.teamId, userId);

    await this.prisma.teamMessage.updateMany({
      where: { teamId: message.teamId, isPinned: true },
      data: { isPinned: false, pinnedAt: null, pinnedBy: null },
    });

    const pinned = await this.prisma.teamMessage.update({
      where: { id: messageId },
      data: { isPinned: true, pinnedAt: new Date(), pinnedBy: userId },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
            specialization: true,
            level: true,
          },
        },
      },
    });

    this.chatSse.broadcastToRoom(this.roomKey(message.teamId), {
      type: 'pin_updated',
      teamId: message.teamId,
    });

    return {
      ...pinned,
      author: toUserBrief(pinned.author),
    };
  }

  async unpinMessage(messageId: string, userId: string) {
    const message = await this.prisma.teamMessage.findUnique({
      where: { id: messageId },
      select: { id: true, teamId: true, isPinned: true },
    });
    if (!message) throw new NotFoundException('Сообщение не найдено');
    if (!message.isPinned) {
      throw new BadRequestException('Сообщение не закреплено');
    }

    await this.ensureManager(message.teamId, userId);

    const unpinned = await this.prisma.teamMessage.update({
      where: { id: messageId },
      data: { isPinned: false, pinnedAt: null, pinnedBy: null },
    });

    this.chatSse.broadcastToRoom(this.roomKey(message.teamId), {
      type: 'pin_updated',
      teamId: message.teamId,
    });

    return unpinned;
  }

  async getPinnedMessage(teamId: string, userId: string) {
    await this.ensureMember(teamId, userId);

    const pinned = await this.prisma.teamMessage.findFirst({
      where: { teamId, isPinned: true },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
            role: true,
            specialization: true,
            level: true,
          },
        },
      },
    });

    if (!pinned) return null;

    return {
      ...pinned,
      author: toUserBrief(pinned.author),
    };
  }
}
