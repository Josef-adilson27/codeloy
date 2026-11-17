import { NotificationResponce } from "@/api/notification/types";
import { PhotoResponse } from "@/api/photosApi/dto/photo-response.dto";
import {
  Project,
  ProjectLevel,
  ProjectStatus,
  Reviewer,
} from "../project/types";
import { InvitationResponse } from "../join_invitations/types";
import { JoinRequestResponce } from "../join_requests/types.ts/JoinRequestResponse";
import {UserExperienceType } from "@/components/account/experience/types";

export type UserRole = "DEVELOPER" | "TEAMLEAD" | "MENTOR" | "ADMIN";
export type UserStatus = "ACTIVE" | "INACTIVE" | "BLOCKED";
export type UserLevel = "JUNIOR" | "MIDDLE" | "SENIOR";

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
  photos: PhotoResponse[];
};

export type Developer_UserStatus =
  | "ACTIVE"
  | "KICKED_OUT"
  | "LEFT"
  | "COMPLETED";

export type ProjectDetailstStatus = "ACTIVE" | "PAUSED" | "COMPLETED" | "LEFT";

export type DeveloperProjectsDetails = {
  id: string;
  developer_ProjectId: string;
  developer_UserId: string;

  // Статусы и причины
  developer_UserKickOutReason?: string | null;
  developer_UserLeftOutReason?: string | null;
  developer_PausedReason?: string | null;
  developer_ProjectStatus: ProjectDetailstStatus;
  developer_UserStatus: Developer_UserStatus; 

  // Снапшот данных проекта на момент завершения
  developer_ProjectName: string;
  developer_ProjectDescription: string;
  developer_TeamSize: number;
  developer_GithubRepo?: string | null;
  developer_ProjectTechStack: string[];
  developer_ProjectCreatedAt: Date | string;
  developer_ProjectCompletedAt?: Date | string | null;

  // Автоматические метрики разработчика
  developer_TotalPR: number;
  developer_TasksAssigned: number;
  developer_TasksCompleted: number;
  developer_TasksOverdue: number;
  developer_TaskCompletionPercentage: number;
  developer_CommitsCount: number;
  developer_CommentsCount: number;
  developer_Accomplishments: string[];
  developer_TechStackUsed: string[];

  // Оценки Тимлида (Soft / Hard Skills)
  developer_Technical: number;
  developer_Motivation: number;
  developer_Learning: number;
  developer_Independence: number;
  developer_Responsibility: number;
  developer_Teamwork: number;
  developer_CodeQualityScore: number;
  developer_ProblemSolving: number;
  developer_Communication: number;
  developer_TeamleadReview?: string | null;

  // Данные от самого разработчика (Self Review / Ретроспектива)
  developer_SelfReview?: string | null;
  developer_MyContribution?: string | null;

  // Отзывы от команды 
  developer_TeamReviews: string[]; 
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
   consentToProcessing: boolean
};

export type LoginData = {
  email: string;
  password: string;
};

export type RegisterResponse = {
  user: User;
  token: string;
};
