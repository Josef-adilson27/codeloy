import {
  DeveloperProjectsDetails,
  MentorProjectsDetails,
  TeamleadProjectsDetails,
  User,
  UserLevel,
  UserRole,
} from "../auth/types";
import { Task, TaskArea } from "../taskboard/types";

export type Reviewer = {
  mark: number; // 1-5
  content: string;
  avatar: string;
  name: string;
  role: string;
  rating: number;
};

// Отзыв от разработчика
// export type Developer = {
//   id: string;
//   role: "developer";
//   rating: string;
//   name: string;
//   avatar: string;
//   review: string;
//   date?: Date;
// };

export type Project = {
  // Основная информация
  id: string; // Унифицированный ID (string/number)
  name: string; // Название проекта
  description: string; // Описание проекта
  // Участники и роли
  mentorId?: number | null; // Ментор проекта (наблюдатель)
  teamleadId?: string; // Тимлид проекта (Prisma field)
  teamleadCreatorId?: string; // Legacy alias
  teamId?: number[]; // Участники-разработчики
  links?: (Link | string)[];
  area: TaskArea | string;
  maxTeamCount: number; // Максимум участников
  currentTeamCount?: number; // Текущее число участников
  teamSize?: number; // Размер команды (для completed проектов)

  // Технический стек
  techStack: string[]; // ["React", "TypeScript", "Node.js"]

  requiredRoles: DeveloperRoleReqiuredForProject[];

  // Статус и уровни
  status: ProjectStatus;
  pauseReason?: string | null;
  level?: "junior" | "middle" | "senior" | ProjectLevel;

  // Оценки и рейтинг
  rating: number; // Общий рейтинг проекта

  // GitHub и PR
  githubUrl: string; // Алиас для githubRepo
  liveUrl?: string | null; // Ссылка на деплой
  prsMerged?: PullRequest[]; // после завершения проекта это поле должно удалиться

  // Прогресс и задачи
  tasksTotal: number; // Всего задач
  tasksCompleted: number; // Выполнено задач
  progress: number; // Прогресс в процентах
  tasks?: Task[]; //  после завершения проекта это поле должно удалиться
  // Временные метки
  createdAt: string | Date; // Дата создания
  updatedAt?: string | Date; // Дата обновления
  startedAt?: string | Date | null;
  completedAt?: string | Date | null; // Дата завершения
  participants: ProjectParticipant[];
};

export type ProjectParticipant = {
  id: string;
  projectId: string;
  userId: string;
  position?: UserPosition;
  role: UserRole;
  level?: UserLevel | "LEAD" | "ARCHTECT" | "ARCHITECT";
  joinedAt: Date | string;
  leftAt?: Date | string | null;
  status: "ACTIVE" | "LEFT" | "KICKEDOUT" | "KICKED_OUT" | "COMPLETED" | string;
  user: User;
};

type RequiredRole = {
  role: string;
  count: number;
  skills: string[];
  experience: "JUNIOR" | "MIDDLE" | "SENIOR";
};

export type ProjectRequirement = {
  // Основные требования
  description: string;
  roles: RequiredRole[];

  userId: string;
  // Желательные навыки
  niceToHave: string[];

  // Условия работы
  timeCommitment: "FULL_TIME" | "PART_TIME" | "FLEXIBLE";
  minHoursPerWeek: number;
  duration: string; // "3 месяца", "6 месяцев", "1 год"

  // Ожидания от участников
  expectations: string[];

  // Что получит разработчик
  benefits: string[];
};

export type PullRequest = {
  id: string;
  title: string;
  url: string;
  author: string;
  status: "open" | "review" | "merged" | "closed";
  createdAt: string;
};

// export type TaskStatus =
//   | "backlog"
//   | "todo"
//   | "in_progress"
//   | "review"
//   | "completed"
//   | "overdue"
//   | "deferred";

export type TaskPriority = "low" | "medium" | "high" | "urgent";

export type ProjectStatus = "PAUSED" | "ACTIVE" | "COMPLETED" | "ARCHIVED";
export type ProjectLevel = "JUNIOR" | "MIDDLE" | "SENIOR";

export type ProjectSideLink = {
  id: string;
  projectId: string;
  name: string;
  link: string;
};

export interface GetFilteredProjects {
  id?: string | undefined;
  search?: string | undefined;
  rating?: number | undefined;
  tech?: string[];
  projectStatus?: ProjectStatus | undefined;
  page?: number;
  limit?: number;
}

export type DeveloperRoleReqiuredForProject = {
  id: string;
  position: UserPosition;
  level: UserLevel;
  techStack: string[];
  count: number;
  filledCount: number;
  requirements: string | null;
};

export type UserPosition =
  // ============================================
  // РАЗРАБОТЧИКИ (технические роли)
  // ============================================
  | "FRONTEND_DEVELOPER"
  | "BACKEND_DEVELOPER"
  | "FULLSTACK_DEVELOPER"
  | "MOBILE_DEVELOPER"
  | "DEVOPS_ENGINEER"
  | "QA_ENGINEER"
  | "SECURITY_ENGINEER"

  // ============================================
  // ДИЗАЙНЕРЫ
  // ============================================
  | "UI_UX_DESIGNER"
  | "GRAPHIC_DESIGNER"
  | "PRODUCT_DESIGNER"

  // ============================================
  // ДАННЫЕ И АНАЛИТИКА
  // ============================================
  | "DATA_ANALYST"
  | "DATA_SCIENTIST"
  | "DATA_ENGINEER"

  // ============================================
  // УПРАВЛЕНИЕ
  // ============================================
  | "PROJECT_MANAGER"
  | "PRODUCT_OWNER"
  | "SCRUM_MASTER"
  | "TEAM_LEAD"
  | "TECH_LEAD"

  // ============================================
  // МЕНТОРСТВО
  // ============================================
  | "MENTOR"
  | "TECH_MENTOR"

  // ============================================
  // АНАЛИТИКА И ТРЕБОВАНИЯ
  // ============================================
  | "BUSINESS_ANALYST"
  | "SYSTEMS_ANALYST"

  // ============================================
  // ДОКУМЕНТАЦИЯ И КОНТЕНТ
  // ============================================
  | "TECHNICAL_WRITER"
  | "CONTENT_MANAGER"

  // ============================================
  // МАРКЕТИНГ
  // ============================================
  | "MARKETING_SPECIALIST"
  | "SEO_SPECIALIST"

  // ============================================
  // ПОДДЕРЖКА
  // ============================================
  | "SUPPORT_ENGINEER"
  | "CUSTOMER_SUCCESS";



  
export interface ProjectCreate {
  name: string;
  description: string;
  techStack: string;
  area: string;
  githubUrl?: string;
  githubRepo?: string;
  liveUrl?: string;
  requiredRoles: Omit<DeveloperRoleReqiuredForProject, "id">[];
}

export interface ProjectUpdateRolePayload {
  position: UserPosition | string;
  level: UserLevel;
  techStack: string[];
  count: number;
  filledCount: number;
  requirements?: string;
}

export interface ProjectUpdate {
  name?: string;
  description?: string;
  techStack?: string | string[];
  area?: string;
  githubUrl?: string;
  liveUrl?: string;
  requiredRoles?: ProjectUpdateRolePayload[];
}

export interface ProjectStatusChange {
  projectId: string;
  status: ProjectStatus;
  pauseReason: string;
}


export type DetailedProject =
  | DeveloperProjectsDetails
  | TeamleadProjectsDetails
  | MentorProjectsDetails;



export type Link = {
    name: string;
    link: string;
    id: string;
    projectId: string | null;
}



export interface RatingCriteria {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  value: number;
}

export interface DeveloperRating {
  userId: string;
  teamleadId: string;
  projectId: string;
  criteria: Record<string, number>;
  teamleadReview: string;
}


export interface PersonalProjectResponse {
  id: string;
  name: string;
  url: string;
  githubUrl: string;
  description: string | null;
  createdAt: string;
  updatedAt?: string;
}

// Тело запроса на создание
export interface CreatePersonalProject {
  name: string;
  url: string;
  githubUrl: string;
  description?: string;
}

// Тело запроса на изменение: id теперь не здесь, а в UpdatePersonalProjectVars
export type UpdatePersonalProject = Partial<CreatePersonalProject>;

export interface UpdatePersonalProjectVars {
  id: string;
  data: UpdatePersonalProject;
}

export interface UserProjectResponse {
      type: 'DEVELOPER' | 'MENTOR' | 'TEAMLEAD';
      project: Project;
      details:
        | TeamleadProjectsDetails
        | DeveloperProjectsDetails
        | MentorProjectsDetails;
    }