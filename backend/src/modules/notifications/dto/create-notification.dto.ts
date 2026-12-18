
import {
  IsString,
  IsOptional,
  IsEnum,
  IsNotEmpty,
  IsUUID,
  MaxLength,
  IsBoolean,
} from 'class-validator';

// ============================================
// ENUM'ы
// ============================================

export enum NotificationStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  KICKEDOUT = 'KICKEDOUT',
}

export enum NotificationCategory {
  PROJECT = 'PROJECT',
  TASK = 'TASK',
  REVIEW = 'REVIEW',
  MENTOR = 'MENTOR',
  SOCIAL = 'SOCIAL',
  SYSTEM = 'SYSTEM',
  ACHIEVEMENT = 'ACHIEVEMENT',
}

export enum NotificationPriority {
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
}

export enum typeOfNotification {
  // Проектные
  PROJECT_JOIN_REQUEST = 'PROJECT_JOIN_REQUEST',
  PROJECT_JOIN_ACCEPTED = 'PROJECT_JOIN_ACCEPTED',
  PROJECT_JOIN_REJECTED = 'PROJECT_JOIN_REJECTED',
  PROJECT_MEMBER_ADDED = 'PROJECT_MEMBER_ADDED',
  PROJECT_MEMBER_LEFT = 'PROJECT_MEMBER_LEFT',
  PROJECT_MEMBER_KICKED = 'PROJECT_MEMBER_KICKED',
  PROJECT_COMPLETED = 'PROJECT_COMPLETED',
  PROJECT_PAUSED = 'PROJECT_PAUSED',
  PROJECT_ACTIVATED = 'PROJECT_ACTIVATED',
  PROJECT_MEMBERSHIP_ACCEPTED = 'PROJECT_MEMBERSHIP_ACCEPTED',

  // Задачные
  TASK_ASSIGNED = 'TASK_ASSIGNED',
  TASK_UPDATED = 'TASK_UPDATED',
  TASK_COMPLETED = 'TASK_COMPLETED',
  TASK_OVERDUE = 'TASK_OVERDUE',
  TASK_REVIEW_REQUESTED = 'TASK_REVIEW_REQUESTED',

  // Код-ревью
  PR_CREATED = 'PR_CREATED',
  PR_APPROVED = 'PR_APPROVED',
  PR_CHANGES_REQUESTED = 'PR_CHANGES_REQUESTED',
  PR_MERGED = 'PR_MERGED',
  PR_COMMENT = 'PR_COMMENT',

  // Менторские
  MENTOR_ASSIGNED = 'MENTOR_ASSIGNED',
  MENTOR_QUESTION = 'MENTOR_QUESTION',
  MENTOR_REVIEW_REQUESTED = 'MENTOR_REVIEW_REQUESTED',
  MENTOR_FEEDBACK = 'MENTOR_FEEDBACK',

  // Социальные
  MENTION = 'MENTION',
  COMMENT = 'COMMENT',
  REPLY = 'REPLY',
  FOLLOW = 'FOLLOW',

  // Системные
  WELCOME = 'WELCOME',
  ACHIEVEMENT = 'ACHIEVEMENT',
  ANNOUNCEMENT = 'ANNOUNCEMENT',

  //для голосования
    VOTING_PROJECT_DELETED = 'PROJECT_DELETED',

  // Командные групповые чаты
  COMMAND_CHAT_INVITE = 'COMMAND_CHAT_INVITE',
  COMMAND_CHAT_INVITE_ACCEPTED = 'COMMAND_CHAT_INVITE_ACCEPTED',
  COMMAND_CHAT_INVITE_REJECTED = 'COMMAND_CHAT_INVITE_REJECTED',

  // Команды
  TEAM_INVITE = 'TEAM_INVITE',
  TEAM_INVITE_ACCEPTED = 'TEAM_INVITE_ACCEPTED',
  TEAM_INVITE_REJECTED = 'TEAM_INVITE_REJECTED',
  TEAM_MEMBER_KICKED = 'TEAM_MEMBER_KICKED',
  TEAM_MEMBER_LEFT = 'TEAM_MEMBER_LEFT',
}

// ============================================
// DTO
// ============================================

export class CreateNotificationDto {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  receiverId: string;

  @IsEnum(typeOfNotification)
  type: typeOfNotification;

  @IsEnum(NotificationCategory)
  category: NotificationCategory;

  @IsEnum(NotificationPriority)
  priority: NotificationPriority;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  message: string;
}
