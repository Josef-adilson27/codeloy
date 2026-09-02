import { ProjectLevel, ProjectStatus, User } from '@prisma/client';


export type UserJwtType = {
  id: string;
  email: string;
  role: string;
  name: string;
  avatar:string
  level:string
};

export type Education = {
  institution: string;
  specialization: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  graduated: boolean;
  description: string;
  grade: string;
  diploma: string;
};



export type DeveloperProjectsDetailsType = {
  //данные проекта
  developerProjectId: number;
  developerProjectName: string;
  developerProjectDescription: string;
  developerProjectLevel: string;
  developerProjectStatus: 'active' | 'completed' | 'paused';
  developerTeamList: User[];
  developerTeamSize: number;
  developerGithubRepo: string;
  developerCreatedAt: string; // Дата создания
  developerCompletedAt?: string; // Дата завершения
  developerMentorReview: '';
  developerMentorMark: number; // Оценка от тимлида
  // developerTeamleadReview: Review; // Отзыв от тимлида  // на призме json
  developerCodeReviewsDone: number; // Проведено код-ревью
  developerMyContribution: string;
  developerTechStack: string[];
  // метрики
  developerTotalPR: number;
  developerTasksCompleted: number; // Завершено задач
  developerTaskCompletionPercentage: number; // % выполненных задач
  developerTasksTotal: number; // Всего задач в проекте
  developerCommitsCount: number; // Количество коммитов
  developerCommentsCount: number; // Комментариев в чате/PR
  // Качественные метрики
  developerCodeQualityScore: number; // Оценка качества кода (1-5)
  developerProblemSolving: number; // Оценка решения проблем (1-5)
  developerCommunication: number; // Оценка коммуникации (1-5)
  // Что конкретно сделал (список)
  developerAccomplishments: string[]; // ["Разработал систему авторизации", "Настроил CI/CD"]
  developerTechStackUsed: string[]; // ["React", "TypeScript", "Node.js"]

  // Участие в жизни команды
  developerTeamActivity: {
    developerParticipatedInMeetings: number; // Участие в встречах (%)
    developerHelpedOthersCount: number; // Помощь другим разработчикам
    developerAskedForHelpCount: number; // Обращений за помощью
  };
};

export type TeamleadProjectsDetailsType = {
  //данные проекта
  teamleadProjectId: number;
  teamleadProjectName: string;
  teamleadProjectDescription: string;
  teamleadProjectLevel: ProjectLevel;
  teamleadProjectStatus: ProjectStatus;
  teamleadProjectGitHubUrl: string;
  teamleadProjectLiveUrl?: string;
  teamleadProjectTeamSize: number;
  teamleadProjectTasksCount: number;
  teamleadProjectTasksCompleted: number;

  // Оценка от ментора
  teamleadProjectMentorMark: number;
  // teamleadProjectMentorReview: Review;

  // Отзывы от команды
  // teamleadProjectTeamReviews: Review[];
  teamleadProjectTeamMark?: number;

  // Метрики управления
  teamleadProjectTotalCheckedPR: number;
  teamleadProjectCodeReviewsDone: number;
  teamleadProjectCompletionRate: number;
  teamleadProjectTotalPRsChecked?: number;

  // Метрики управления
  teamleadProjectOnTimeDeliveryRate: number;
  teamleadProjectTeamRetentionRate: number;
  teamleadProjectMeetingsConducted: number;

  // Даты
  teamleadProjectStartedAt: Date;
  teamleadProjectCompletedAt?: Date;
  teamleadProjectPausedAt?: Date;
  teamleadProjectResumedAt?: Date;
  teamleadProjectPausedReason?: string;
};
