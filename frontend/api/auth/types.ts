import { NotificationResponce } from "@/api/notification/types";

import {
  PersonalProjectResponse,
  Project,
  ProjectStatus,
  Reviewer,
} from "../project/types";
import { InvitationResponse } from "../join-invitations/types";
import { JoinRequestResponce } from "../join_requests/types";

import { PhotoResponse } from "../photos/types";
import { Article } from "../articles/types";
import { YouTubeVideoResponse } from "../youTube_api/types";

import { IdeaProject } from "../ideas/types";
import { UserExperienceType } from "@/components/accounts/shared/experince/types";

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
  experience: string | number;
  reviewsCount: number;
  status: UserStatus;
  role: UserRole;
  level: string;
  rating: number;
  bio: string;

  myWebSite: string;
  languages: string | string[];
  age: string;
  specialization: string;
  joinedAt: string;
  techStack: string[];
  completedProjectsCount: number;
  articlesCount?: number;
  articles: Article[];
  userYoutubeVideo: YouTubeVideoResponse[];
 ideaProjects: IdeaProject[]
  projects: Project[];
  education: Education;
  teamleadProjectsDetails: TeamleadProjectsDetails[];
  developerProjectsDetails: DeveloperProjectsDetails[];
  mentorProjectsDetails: MentorProjectsDetails[];
  personalProjects: PersonalProjectResponse[];
  userExperience: UserExperienceType[];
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
  project?: Partial<Project> | null;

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

  // Оценки Тимлида (добавляются после завершения проекта)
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
  id?: string;
  teamlead_UserId?: string;
  // данные проекта
  teamlead_ProjectId: string | number;
  project?: Partial<Project> | null;
  teamlead_ProjectName?: string;
  teamlead_ProjectDescription?: string;

  teamlead_ProjectStatus: ProjectStatus | ProjectDetailstStatus;
  teamlead_ProjectGitHubUrl?: string | null;
  teamlead_ProjectLiveUrl?: string | null;
  teamlead_ProjectTeamSize: number;
  teamlead_ProjectTasksCount: number;
  teamlead_ProjectTasksCompleted: number;
  teamlead_SelfReview?: string | null;

  // Оценка от ментора (добавляется после завершения проекта)
  teamlead_ProjectMentorMark?: number | null;
  teamlead_ProjectMentorReview?:
    | Partial<Reviewer>
    | Record<string, unknown>
    | null;

  // Отзывы от команды
  teamlead_ProjectTeamReviews: Reviewer[];
  teamlead_ProjectTeamMark?: number | null;

  // Метрики управления
  teamlead_ProjectTotalCheckedPR: number;
  teamlead_ProjectCodeReviewsDone: number;
  teamlead_ProjectCompletionRate?: number | null;
  teamlead_ProjectTotalPRsChecked?: number;

  // Метрики управления
  teamlead_ProjectOnTimeDeliveryRate?: number | null;
  teamlead_ProjectTeamRetentionRate?: number | null;
  teamlead_ProjectMeetingsConducted: number;

  // Даты
  teamlead_ProjectCreatedAt?: Date | string;
  teamlead_ProjectStartedAt?: Date | string;
  teamlead_ProjectCompletedAt?: Date | string | null;
  teamlead_ProjectPausedAt?: Date | string | null;
  teamlead_ProjectResumedAt?: Date | string | null;
  teamlead_ProjectPausedReason?: string | null;
};

export type MentorProjectsDetails = {
  // ID и связи
  id: string;
  mentor_ProjectId: string;
  mentor_UserId: string;
  mentor_TeamleadId: string;
  project?: Partial<Project> | null;

  // Данные проекта
  mentor_ProjectName: string;
  mentor_ProjectDescription: string;
  mentor_ProjectLevel?: string;
  mentor_ProjectStatus: ProjectStatus | ProjectDetailstStatus;
  mentor_TeamList: User[];
  mentor_TeamSize: number;
  mentor_GithubRepo?: string | null;

  mentor_CreatedAt: Date | string;
  mentor_CompletedAt?: Date | string | null;
  mentor_ProjectCreatedAt?: Date | string;
  mentor_ProjectCompletedAt?: Date | string | null;

  // Оценка деятельности ментора (добавляется после завершения проекта)
  mentor_MentorMark?: number | null;
  mentor_MentorReview?: string | null;
  mentor_TeamleadReview?: string | null;
  mentor_TeamReviews: Reviewer[];
  mentor_SelfReview?: string | null;

  // Менторская деятельность
  mentor_ArchitectureReviews: number;
  mentor_CodeReviewsDone: number;
  mentor_TotalAdvicesGiven: number;
  mentor_MeetingsConducted: number;
  mentor_TeamSatisfaction?: number | null;

  // Влияние ментора
  mentor_AverageTeamImprovement?: number | null;
  mentor_TeamGrowth?: number | null;
  mentor_ProjectCompletionRate?: number | null;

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
  consentToProcessing: boolean;
};

export type LoginData = {
  email: string;
  password: string;
};

export type RegisterResponse = {
  user: User;
  token: string;
};
