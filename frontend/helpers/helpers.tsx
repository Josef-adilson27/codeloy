import { DeveloperProjectsDetails, MentorProjectsDetails, TeamleadProjectsDetails, UserRole } from "@/api/auth/types";
import { DetailedProject } from "@/api/project/types";



export const formatDate = (
  date: string | Date | null | undefined,
  options?: Intl.DateTimeFormatOptions,
): string => {
  if (!date) return "Дата не указана";

  const dateObj = typeof date === "string" ? new Date(date) : date;

  if (isNaN(dateObj.getTime())) return "Некорректная дата";

  const defaultOptions: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  };

  return dateObj.toLocaleDateString("ru-RU", { ...defaultOptions, ...options });
};

// utils/helpers.ts

// ============================================
// РОЛИ
// ============================================

export const getRoleText = (role: string): string => {
  switch (role) {
    case 'DEVELOPER':
      return 'Разработчик';
    case 'TEAMLEAD':
      return 'Тимлид';
    case 'MENTOR':
      return 'Ментор';
    case 'ADMIN':
      return 'Администратор';
    default:
      return role;
  }
};

export const getRoleColor = (role: string): string => {
  switch (role) {
    case 'DEVELOPER':
      return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'TEAMLEAD':
      return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    case 'MENTOR':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    case 'ADMIN':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
};

// ============================================
// СТАТУСЫ ПОЛЬЗОВАТЕЛЯ
// ============================================

export const getUserStatusText = (status: string): string => {
  switch (status) {
    case 'ACTIVE':
      return 'Активен';
    case 'INACTIVE':
      return 'Неактивен';
    case 'BLOCKED':
      return 'Заблокирован';
    default:
      return status;
  }
};

export const getUserStatusColor = (status: string): string => {
  switch (status) {
    case 'ACTIVE':
      return 'bg-green-500/20 text-green-400 border-green-500/30';
    case 'INACTIVE':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    case 'BLOCKED':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
};

// ============================================
// СТАТУСЫ ПРОЕКТОВ
// ============================================

export const getProjectStatusText = (status: string): string => {
  switch (status) {
    case 'ACTIVE':
      return 'Активен';
    case 'COMPLETED':
      return 'Завершен';
    case 'PAUSED':
      return 'Приостановлен';
    case 'ARCHIVED':
      return 'Архивирован';
    default:
      return status;
  }
};

export const getProjectStatusColor = (status: string): string => {
  switch (status) {
    case 'ACTIVE':
      return 'bg-green-500/20 text-green-400 border-green-500/30';
    case 'COMPLETED':
      return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'PAUSED':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    case 'ARCHIVED':
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
};

// ============================================
// СТАТУСЫ ЗАДАЧ
// ============================================

export const getTaskStatusText = (status: string): string => {
  switch (status) {
    case 'BACKLOG':
      return 'Бэклог';
    case 'TODO':
      return 'К выполнению';
    case 'IN_PROGRESS':
      return 'В работе';
    case 'REVIEW':
      return 'На ревью';
    case 'COMPLETED':
      return 'Завершена';
    case 'OVERDUE':
      return 'Просрочена';
    case 'DEFERRED':
      return 'Отложена';
    default:
      return status;
  }
};

export const getTaskStatusColor = (status: string): string => {
  switch (status) {
    case 'BACKLOG':
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    case 'TODO':
      return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'IN_PROGRESS':
      return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    case 'REVIEW':
      return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    case 'COMPLETED':
      return 'bg-green-500/20 text-green-400 border-green-500/30';
    case 'OVERDUE':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    case 'DEFERRED':
      return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
};

// ============================================
// ПРИОРИТЕТЫ ЗАДАЧ
// ============================================

export const getTaskPriorityText = (priority: string): string => {
  switch (priority) {
    case 'LOW':
      return 'Низкий';
    case 'MEDIUM':
      return 'Средний';
    case 'HIGH':
      return 'Высокий';
    case 'URGENT':
      return 'Срочный';
    default:
      return priority;
  }
};

export const getTaskPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'LOW':
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    case 'MEDIUM':
      return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'HIGH':
      return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    case 'URGENT':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
};

// ============================================
// УРОВНИ
// ============================================

export const getLevelText = (level: string): string => {
  switch (level) {
    case 'JUNIOR':
      return 'Junior';
    case 'MIDDLE':
      return 'Middle';
    case 'SENIOR':
      return 'Senior';
    case 'LEAD':
      return 'Lead';
    case 'ARCHITECT':
      return 'Architect';
    default:
      return level;
  }
};

export const getLevelColor = (level: string): string => {
  switch (level) {
    case 'JUNIOR':
      return 'bg-green-500/20 text-green-400 border-green-500/30';
    case 'MIDDLE':
      return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'SENIOR':
      return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
    case 'LEAD':
      return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    case 'ARCHITECT':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
};



export const findDetailedProject = (
  detailedProjects: DetailedProject[],
  role: UserRole,
  projectId: string | number,
): DetailedProject | undefined => {
  const targetId = String(projectId);

  return detailedProjects.find((project) => {
    switch (role) {
      case "DEVELOPER":
        return (
          "developer_ProjectId" in project &&
          String((project as DeveloperProjectsDetails).developer_ProjectId) ===
            targetId
        );

      case "TEAMLEAD":
        return (
          "teamlead_ProjectId" in project &&
          String((project as TeamleadProjectsDetails).teamlead_ProjectId) ===
            targetId
        );

      case "MENTOR":
        return (
          "mentor_ProjectId" in project &&
          String((project as MentorProjectsDetails).mentor_ProjectId) ===
            targetId
        );

      default:
        return false;
    }
  });
};

export const getDetailedProject = (
  detailedProjects: DetailedProject[],
  role: UserRole,
  projectId: string | number,
): DetailedProject => {
  const project = findDetailedProject(detailedProjects, role, projectId);

  if (!project) {
    throw new Error(
      `Проект с ID "${String(projectId)}" и ролью "${role}" не найден`,
    );
  }

  return project;
};


const HAS_SCHEME = /^[a-z][a-z\d+.-]*:\/\//i;

// "my-project.com" -> "https://my-project.com"
export const normalizeUrl = (value: string): string => {
  const v = value.trim();
  return !v || HAS_SCHEME.test(v) ? v : `https://${v}`;
};


export const parseHttpUrl = (value: string): URL | null => {
  try {
    const url = new URL(value);
    const isHttp = url.protocol === "http:" || url.protocol === "https:";
    return isHttp && url.hostname.includes(".") ? url : null;
  } catch {
    return null;
  }
};