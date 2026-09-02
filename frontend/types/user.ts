
// import { NotificationType } from "./notification";
// import { Project, ProjectLevel, ProjectStatus, Reviewer } from "./project";
// import { Photo } from "./photo";

// export type UserRole = "DEVELOPER" | "TEAMLEAD" | "MENTOR" | "ADMIN";
// export type UserStatus = "ACTIVE" | "INACTIVE" | "BLOCKED";

// export type User = {
//   id: string;
//   name: string;
//   email: string;
//   github: string;
//   passwordHash: string;
//   avatar: string;
//   location: string;
//   experience: string;
//   reviewsCount: number;
//   status: UserStatus;
//   role: UserRole;
//   level: string;
//   rating: number;
//   bio: string;

//   myWebSite: string;
//   languages: string;
//   age: string;
//   specialization: string;
//   joinedAt: string;
//   techStack: string[];
//   completedProjectsCount: number;

//   projects: Project[];
//   education: Education;
//   teamleadProjectsDetails: TeamleadProjectsDetails[];
//   developerProjectsDetails: DeveloperProjectsDetails[];
//   notifications: NotificationType[];
//   invitations: Invitaion[];
//   joinRequests: JoinRequest[];
//   photos:Photo[]
// };



// export type DeveloperProjectsDetails = {
//   //данные проекта
//   developer_ProjectId: number;
//   developer_UserId: number;
//   developer_ProjectName: string;
//   developer_ProjectDescpription: string;
//   developer_ProjectLevel: string;
//   developer_ProjectStatus: "active" | "completed" | "paused";

//   // developer_TeamList: User[];
//   developer_ProjectRaiting: number;
//   developer_TeamSize: number;
//   developer_GithubRepo: string;

//   developer_CreatedAt: string; // Дата создания
//   developer_CompletedAt?: string; // Дата завершения

//   developer_MentorReview: Reviewer;
//   developer_MentorMark: number; // Оценка от тимлида
//   developer_TeamleadReview: Reviewer; // Отзыв от тимлида  // на призме json
//   developer_MyContribution: string;
//   developer_TechStack: string[];
//   // метрики
//   developer_TotalPR: number;
//   developer_TasksCompleted: number; // Завершено задач
//   developer_TaskCompletionPercentage: number; // % выполненных задач
//   developer_TasksTotal: number; // Всего задач в проекте
//   developer_CommitsCount: number; // Количество коммитов
//   developer_CommentsCount: number; // Комментариев в чате/PR
//   // Качественные метрики
//   developer_CodeQualityScore: number; // Оценка качества кода (1-5)
//   developer_ProblemSolving: number; // Оценка решения проблем (1-5)
//   developer_Communication: number; // Оценка коммуникации (1-5)
//   // Что конкретно сделал (список)
//   developer_Accomplishments: string[]; // ["Разработал систему авторизации", "Настроил CI/CD"]
//   developer_TechStackUsed: string[]; // ["React", "TypeScript", "Node.js"]
//   developer_ParticipatedInMeetings: number; // Участие в встречах (%)
//   developer_HelpedOthersCount: number; // Помощь другим разработчикам
//   developer_AskedForHelpCount: number; // Обращений за помощью
// };

// export type TeamleadProjectsDetails = {
//   //данные проекта
//   teamlead_ProjectId: number;
//   teamlead_ProjectName: string;
//   teamlead_ProjectDescription: string;
//   teamlead_ProjectLevel: ProjectLevel;
//   teamlead_ProjectStatus: ProjectStatus;
//   teamlead_ProjectGitHubUrl: string;
//   teamlead_ProjectLiveUrl?: string;
//   teamlead_ProjectTeamSize: number;
//   teamlead_ProjectTasksCount: number;
//   teamlead_ProjectTasksCompleted: number;

//   // Оценка от ментора
//   teamlead_ProjectMentorMark: number;
//   teamlead_ProjectMentorReview: Reviewer;

//   // Отзывы от команды
//   teamlead_ProjectTeamReviews: Reviewer[];
//   teamlead_ProjectTeamMark?: number;

//   // Метрики управления
//   teamlead_ProjectTotalCheckedPR: number;
//   teamlead_ProjectCodeReviewsDone: number;
//   teamlead_ProjectCompletionRate: number;
//   teamlead_ProjectTotalPRsChecked?: number;

//   // Метрики управления
//   teamlead_ProjectOnTimeDeliveryRate: number;
//   teamlead_ProjectTeamRetentionRate: number;
//   teamlead_ProjectMeetingsConducted: number;

//   // Даты
//   teamlead_ProjectStartedAt: Date;
//   teamlead_ProjectCompletedAt?: Date;
//   teamlead_ProjectPausedAt?: Date;
//   teamlead_ProjectResumedAt?: Date;
//   teamlead_ProjectPausedReason?: string;
// };

// export type MentorProjectsDetails = {
//   // ID и связи
//   id: string;
//   mentor_ProjectId: string;
//   mentor_UserId: string;
//   mentor_TeamleadId: string;

//   // Данные проекта
//   mentor_ProjectName: string;
//   mentor_ProjectDescription: string;
//   mentor_ProjectLevel: string;
//   mentor_ProjectStatus: ProjectStatus;
//   mentor_TeamList: User[];
//   mentor_TeamSize: number;
//   mentor_GithubRepo: string;

//   mentor_CreatedAt: Date;
//   mentor_CompletedAt: Date;

//   // Оценка деятельности ментора
//   mentor_MentorMark: number;
//   mentor_MentorReview: string;
//   mentor_TeamleadReview: string;
//   mentor_TeamReviews: Reviewer[];

//   // Менторская деятельность
//   mentor_ArchitectureReviews: number;
//   mentor_CodeReviewsDone: number;
//   mentor_TotalAdvicesGiven: number;
//   mentor_MeetingsConducted: number;
//   mentor_TeamSatisfaction: number;

//   // Влияние ментора
//   mentor_AverageTeamImprovement: number;
//   mentor_TeamGrowth: number;
//   mentor_ProjectCompletionRate: number;

//   // Метрики проекта
//   mentor_TasksCompleted: number;
//   mentor_TasksTotal: number;
//   mentor_TotalPRsChecked: number;

//   // Дополнительные метрики
//   mentor_ProjectTechStack: string[];
//   mentor_ProjectStack: string[];
// };

// export type Education = {
//   institution: string;
//   specialization: string;
//   degree: string;
//   fieldOfStudy: string;
//   startDate: string;
//   endDate: string;
//   isCurrent: boolean;
//   graduated: boolean;
//   description: string;
//   grade: string;
// };

// export type JoinRequest = {
//   id: string;
//   message: string;
//   projectId: string;
//   projectName: string;
//   receiverId: string;
//   receiverName: string;
//   requestDeveloperId: string;
//   requestDeveloperLevel: string;
//   requestDeveloperName: string;
//   requestDeveloperPosition: string;
//   status: "PENDING" | "REJECTED" | "ACCEPTED";
//   user: User;
// };

// export type Invitaion = {
//   id: string;
//   invitationCreatorTeamleadId: string;
//   invitationCreatorTeamleadName: string;
//   invitationCreatorTeamleadAvatar:string
//   message: string;
//   projectId: string;
//   projectName: string;
//   receiverId: string;
//   receiverName: string;
//   status: "PENDING" | "REJECTED" | "ACCEPTED";
//   user: User;
// };

// export type Participant = {
//   id: string;
//   joinedAt: string;
//   projectId: string;
//   leftAt: Date | null;
//   role: UserRole;
//   user: User;
//   userId: string;
// };

// export interface GetFilteredUsers {
//   id?: string;
//   search?: string;
//   rating?: number;
//   tech?: string[];
//   role?: UserRole;
//   page?: number;
//   limit?: number;
// }

// export enum ParticipantPosition {
//   // ============================================
//   // РАЗРАБОТЧИКИ (технические роли)
//   // ============================================
//   FRONTEND_DEVELOPER = "FRONTEND_DEVELOPER",
//   BACKEND_DEVELOPER = "BACKEND_DEVELOPER",
//   FULLSTACK_DEVELOPER = "FULLSTACK_DEVELOPER",
//   MOBILE_DEVELOPER = "MOBILE_DEVELOPER",
//   DEVOPS_ENGINEER = "DEVOPS_ENGINEER",
//   QA_ENGINEER = "QA_ENGINEER",
//   SECURITY_ENGINEER = "SECURITY_ENGINEER",

//   // ============================================
//   // ДИЗАЙНЕРЫ
//   // ============================================
//   UI_UX_DESIGNER = "UI_UX_DESIGNER",
//   GRAPHIC_DESIGNER = "GRAPHIC_DESIGNER",
//   PRODUCT_DESIGNER = "PRODUCT_DESIGNER",

//   // ============================================
//   // ДАННЫЕ И АНАЛИТИКА
//   // ============================================
//   DATA_ANALYST = "DATA_ANALYST",
//   DATA_SCIENTIST = "DATA_SCIENTIST",
//   DATA_ENGINEER = "DATA_ENGINEER",

//   // ============================================
//   // УПРАВЛЕНИЕ
//   // ============================================
//   PROJECT_MANAGER = "PROJECT_MANAGER",
//   PRODUCT_OWNER = "PRODUCT_OWNER",
//   SCRUM_MASTER = "SCRUM_MASTER",
//   TEAM_LEAD = "TEAM_LEAD", // 👈 Уже есть teamleadCreatorId
//   TECH_LEAD = "TECH_LEAD",

//   // ============================================
//   // МЕНТОРСТВО
//   // ============================================
//   MENTOR = "MENTOR", // 👈 Уже есть mentorId
//   TECH_MENTOR = "TECH_MENTOR",

//   // ============================================
//   // АНАЛИТИКА И ТРЕБОВАНИЯ
//   // ============================================
//   BUSINESS_ANALYST = "BUSINESS_ANALYST",
//   SYSTEMS_ANALYST = "SYSTEMS_ANALYST",

//   // ============================================
//   // ДОКУМЕНТАЦИЯ И КОНТЕНТ
//   // ============================================
//   TECHNICAL_WRITER = "TECHNICAL_WRITER",
//   CONTENT_MANAGER = "CONTENT_MANAGER",

//   // ============================================
//   // МАРКЕТИНГ
//   // ============================================
//   MARKETING_SPECIALIST = "MARKETING_SPECIALIST",
//   SEO_SPECIALIST = "SEO_SPECIALIST",

//   // ============================================
//   // ПОДДЕРЖКА
//   // ============================================
//   SUPPORT_ENGINEER = "SUPPORT_ENGINEER",
//   CUSTOMER_SUCCESS = "CUSTOMER_SUCCESS",
// }
