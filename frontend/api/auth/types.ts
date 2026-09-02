import { NotificationResponce } from "@/api/notification/types";
import { PhotoResponse } from "@/api/photosApi/dto/photo-response.dto";
import { Project, ProjectLevel, ProjectStatus, Reviewer } from "../project/types";
import { InvitationResponse } from "../join_invitations/types";
import { JoinRequestResponce } from "../join_requests/types.ts/JoinRequestResponse";

export type UserRole = "DEVELOPER" | "TEAMLEAD" | "MENTOR" | "ADMIN";
export type UserStatus = "ACTIVE" | "INACTIVE" | "BLOCKED";
export type UserLevel = "JUNIOR" | "MIDDLE" | "SENIOR"

export type User = {
  id: string;
  name: string;
  email: string;
  github: string;
  avatar: string;
  location: string;
  experience: string;
  reviewsCount: number;
  status: UserStatus;
  role: UserRole;
  level: string;
  rating: number;
  bio: string;

  myWebSite: string;
  languages: string;
  age: string;
  specialization: string;
  joinedAt: string;
  techStack: string[];
  completedProjectsCount: number;

  projects: Project[];
  education: Education;
  teamleadProjectsDetails: TeamleadProjectsDetails[];
  developerProjectsDetails: DeveloperProjectsDetails[];
  notifications: NotificationResponce[];
  invitations: InvitationResponse[];
  joinRequests: JoinRequestResponce[];
  photos:PhotoResponse[]
};

export type DeveloperProjectsDetails = {
  //данные проекта
  developer_ProjectId: number;
  developer_UserId: number;
  developer_ProjectName: string;
  developer_ProjectDescpription: string;
  developer_ProjectLevel: string;
  developer_ProjectStatus: "active" | "completed" | "paused";

  // developer_TeamList: User[];
  developer_ProjectRaiting: number;
  developer_TeamSize: number;
  developer_GithubRepo: string;

  developer_CreatedAt: string; // Дата создания
  developer_CompletedAt?: string; // Дата завершения

  developer_MentorReview: Reviewer;
  developer_MentorMark: number; // Оценка от тимлида
  developer_TeamleadReview: Reviewer; // Отзыв от тимлида  // на призме json
  developer_MyContribution: string;
  developer_TechStack: string[];
  // метрики
  developer_TotalPR: number;
  developer_TasksCompleted: number; // Завершено задач
  developer_TaskCompletionPercentage: number; // % выполненных задач
  developer_TasksTotal: number; // Всего задач в проекте
  developer_CommitsCount: number; // Количество коммитов
  developer_CommentsCount: number; // Комментариев в чате/PR
  // Качественные метрики
  developer_CodeQualityScore: number; // Оценка качества кода (1-5)
  developer_ProblemSolving: number; // Оценка решения проблем (1-5)
  developer_Communication: number; // Оценка коммуникации (1-5)
  // Что конкретно сделал (список)
  developer_Accomplishments: string[]; // ["Разработал систему авторизации", "Настроил CI/CD"]
  developer_TechStackUsed: string[]; // ["React", "TypeScript", "Node.js"]
  developer_ParticipatedInMeetings: number; // Участие в встречах (%)
  developer_HelpedOthersCount: number; // Помощь другим разработчикам
  developer_AskedForHelpCount: number; // Обращений за помощью
};

export type TeamleadProjectsDetails = {
  //данные проекта
  teamlead_ProjectId: number;
  teamlead_ProjectName: string;
  teamlead_ProjectDescription: string;
  teamlead_ProjectLevel: ProjectLevel;
  teamlead_ProjectStatus: ProjectStatus;
  teamlead_ProjectGitHubUrl: string;
  teamlead_ProjectLiveUrl?: string;
  teamlead_ProjectTeamSize: number;
  teamlead_ProjectTasksCount: number;
  teamlead_ProjectTasksCompleted: number;

  // Оценка от ментора
  teamlead_ProjectMentorMark: number;
  teamlead_ProjectMentorReview: Reviewer;

  // Отзывы от команды
  teamlead_ProjectTeamReviews: Reviewer[];
  teamlead_ProjectTeamMark?: number;

  // Метрики управления
  teamlead_ProjectTotalCheckedPR: number;
  teamlead_ProjectCodeReviewsDone: number;
  teamlead_ProjectCompletionRate: number;
  teamlead_ProjectTotalPRsChecked?: number;

  // Метрики управления
  teamlead_ProjectOnTimeDeliveryRate: number;
  teamlead_ProjectTeamRetentionRate: number;
  teamlead_ProjectMeetingsConducted: number;

  // Даты
  teamlead_ProjectStartedAt: Date;
  teamlead_ProjectCompletedAt?: Date;
  teamlead_ProjectPausedAt?: Date;
  teamlead_ProjectResumedAt?: Date;
  teamlead_ProjectPausedReason?: string;
};

export type MentorProjectsDetails = {
  // ID и связи
  id: string;
  mentor_ProjectId: string;
  mentor_UserId: string;
  mentor_TeamleadId: string;

  // Данные проекта
  mentor_ProjectName: string;
  mentor_ProjectDescription: string;
  mentor_ProjectLevel: string;
  mentor_ProjectStatus: ProjectStatus;
  mentor_TeamList: User[];
  mentor_TeamSize: number;
  mentor_GithubRepo: string;

  mentor_CreatedAt: Date;
  mentor_CompletedAt: Date;

  // Оценка деятельности ментора
  mentor_MentorMark: number;
  mentor_MentorReview: string;
  mentor_TeamleadReview: string;
  mentor_TeamReviews: Reviewer[];

  // Менторская деятельность
  mentor_ArchitectureReviews: number;
  mentor_CodeReviewsDone: number;
  mentor_TotalAdvicesGiven: number;
  mentor_MeetingsConducted: number;
  mentor_TeamSatisfaction: number;

  // Влияние ментора
  mentor_AverageTeamImprovement: number;
  mentor_TeamGrowth: number;
  mentor_ProjectCompletionRate: number;

  // Метрики проекта
  mentor_TasksCompleted: number;
  mentor_TasksTotal: number;
  mentor_TotalPRsChecked: number;

  // Дополнительные метрики
  mentor_ProjectTechStack: string[];
  mentor_ProjectStack: string[];
};

export type CurrentUserDataResponce = {
  user: User;
  detailedProjects: TeamleadProjectsDetails[] | DeveloperProjectsDetails[];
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
};






export type RegisterData = {
  email: string;
  password: string;
  name: string;
  role: UserRole;
};

export type LoginData = {
  email: string;
  password: string;
};

export type RegisterResponse = {
  user: User;
  token: string;
};