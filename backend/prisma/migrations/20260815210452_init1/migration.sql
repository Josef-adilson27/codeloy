-- CreateEnum
CREATE TYPE "VacancyStatus" AS ENUM ('ACTIVE', 'PAUSED', 'CLOSED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "ApplicationStatus" AS ENUM ('PENDING', 'REVIEWING', 'SHORTLISTED', 'INTERVIEWED', 'OFFERED', 'HIRED', 'REJECTED', 'WITHDRAWN');

-- CreateEnum
CREATE TYPE "InterviewType" AS ENUM ('SCREENING', 'TECHNICAL', 'SYSTEM_DESIGN', 'HR');

-- CreateEnum
CREATE TYPE "InterviewStatus" AS ENUM ('SCHEDULED', 'COMPLETED', 'CANCELLED', 'NO_SHOW', 'RESCHEDULED');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('DEVELOPER', 'TEAMLEAD', 'MENTOR', 'ADMIN');

-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('ACTIVE', 'COMPLETED', 'PAUSED');

-- CreateEnum
CREATE TYPE "UserLevel" AS ENUM ('JUNIOR', 'MIDDLE', 'SENIOR', 'LEAD', 'ARCHTECT');

-- CreateEnum
CREATE TYPE "ProjectLevel" AS ENUM ('JUNIOR', 'MIDDLE', 'SENIOR');

-- CreateEnum
CREATE TYPE "TaskStatus" AS ENUM ('BACKLOG', 'TODO', 'IN_PROGRESS', 'REVIEW', 'COMPLETED', 'OVERDUE', 'DEFERRED');

-- CreateEnum
CREATE TYPE "TaskPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'URGENT');

-- CreateEnum
CREATE TYPE "TaskType" AS ENUM ('BUG', 'TASK', 'EPIC', 'RESEARCH');

-- CreateEnum
CREATE TYPE "Developer_UserStatus" AS ENUM ('ACTIVE', 'KICKED_OUT', 'LEFT');

-- CreateEnum
CREATE TYPE "TaskArea" AS ENUM ('BACKEND', 'FRONTEND', 'TESTING', 'DEVOPS', 'ANALYTICS', 'MANAGEMENT', 'DOCUMENTATION', 'SECURITY');

-- CreateEnum
CREATE TYPE "PullRequestStatus" AS ENUM ('OPEN', 'REVIEW', 'MERGED', 'CLOSED');

-- CreateEnum
CREATE TYPE "ReviewTargetType" AS ENUM ('USER', 'PROJECT');

-- CreateEnum
CREATE TYPE "Userlevel" AS ENUM ('JUNIOR', 'MIDDLE', 'SENIOR', 'LEAD', 'ARCHTECT');

-- CreateEnum
CREATE TYPE "Area" AS ENUM ('WEB', 'MOBILE', 'DESKTOP', 'SPA', 'PWA', 'UI_UX', 'BACKEND', 'DEVOPS', 'CLOUD', 'CI_CD', 'SECURITY', 'AI', 'MACHINE_LEARNING', 'DATA_SCIENCE', 'BIG_DATA', 'ANALYTICS', 'GAME_DEV', 'QA', 'AUTOMATION', 'BLOCKCHAIN');

-- CreateEnum
CREATE TYPE "ParticipantPosition" AS ENUM ('FRONTEND_DEVELOPER', 'BACKEND_DEVELOPER', 'FULLSTACK_DEVELOPER', 'MOBILE_DEVELOPER', 'DEVOPS_ENGINEER', 'QA_ENGINEER', 'SECURITY_ENGINEER', 'UI_UX_DESIGNER', 'GRAPHIC_DESIGNER', 'PRODUCT_DESIGNER', 'DATA_ANALYST', 'DATA_SCIENTIST', 'DATA_ENGINEER', 'PROJECT_MANAGER', 'PRODUCT_OWNER', 'SCRUM_MASTER', 'TEAM_LEAD', 'TECH_LEAD', 'MENTOR', 'TECH_MENTOR', 'BUSINESS_ANALYST', 'SYSTEMS_ANALYST', 'TECHNICAL_WRITER', 'CONTENT_MANAGER', 'MARKETING_SPECIALIST', 'SEO_SPECIALIST', 'SUPPORT_ENGINEER', 'CUSTOMER_SUCCESS');

-- CreateEnum
CREATE TYPE "JoinRequestType" AS ENUM ('JOIN_REQUEST', 'INVITING_REQUEST');

-- CreateEnum
CREATE TYPE "JoinRequestStatus" AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED', 'CANCELLED');

-- CreateTable
CREATE TABLE "employer_profiles" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "companyDescription" TEXT,
    "companyWebsite" TEXT,
    "companyLogo" TEXT,
    "companyIndustry" TEXT,
    "companySize" TEXT,
    "companyFounded" INTEGER,
    "companyLocation" TEXT,
    "companyEmail" TEXT,
    "companyPhone" TEXT,
    "totalHires" INTEGER NOT NULL DEFAULT 0,
    "totalVacancies" INTEGER NOT NULL DEFAULT 0,
    "activeVacancies" INTEGER NOT NULL DEFAULT 0,
    "closedVacancies" INTEGER NOT NULL DEFAULT 0,
    "totalInterviews" INTEGER NOT NULL DEFAULT 0,
    "totalCandidates" INTEGER NOT NULL DEFAULT 0,
    "responseRate" DOUBLE PRECISION,
    "averageResponseTime" DOUBLE PRECISION,
    "rating" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "reviewsCount" INTEGER NOT NULL DEFAULT 0,
    "reviews" JSONB[] DEFAULT ARRAY[]::JSONB[],
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "savedCandidates" TEXT[] DEFAULT ARRAY[]::TEXT[],

    CONSTRAINT "employer_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vacancies" (
    "id" TEXT NOT NULL,
    "employerId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "requirements" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "responsibilities" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "techStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "level" TEXT NOT NULL,
    "employmentType" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "locationType" TEXT NOT NULL,
    "salaryMin" INTEGER,
    "salaryMax" INTEGER,
    "salaryCurrency" TEXT NOT NULL DEFAULT 'RUB',
    "experience" INTEGER,
    "benefits" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "status" "VacancyStatus" NOT NULL DEFAULT 'ACTIVE',
    "viewsCount" INTEGER NOT NULL DEFAULT 0,
    "applicantsCount" INTEGER NOT NULL DEFAULT 0,
    "interviewsCount" INTEGER NOT NULL DEFAULT 0,
    "hiresCount" INTEGER NOT NULL DEFAULT 0,
    "deadlineAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "closedAt" TIMESTAMP(3),

    CONSTRAINT "vacancies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "employer_projects" (
    "id" TEXT NOT NULL,
    "employerId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "techStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "level" TEXT NOT NULL,
    "teamSize" INTEGER NOT NULL DEFAULT 1,
    "status" "ProjectStatus" NOT NULL DEFAULT 'ACTIVE',
    "vacancyId" TEXT,
    "positions" INTEGER NOT NULL DEFAULT 1,
    "hiredCount" INTEGER NOT NULL DEFAULT 0,
    "hiredDevelopers" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "employer_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vacancy_applications" (
    "id" TEXT NOT NULL,
    "vacancyId" TEXT NOT NULL,
    "candidateId" TEXT NOT NULL,
    "candidateName" TEXT NOT NULL,
    "candidateEmail" TEXT NOT NULL,
    "candidateAvatar" TEXT,
    "candidateTechStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "candidateExperience" TEXT,
    "coverLetter" TEXT,
    "resumeUrl" TEXT,
    "status" "ApplicationStatus" NOT NULL DEFAULT 'PENDING',
    "score" DOUBLE PRECISION,
    "technicalScore" DOUBLE PRECISION,
    "softScore" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "reviewedAt" TIMESTAMP(3),

    CONSTRAINT "vacancy_applications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invitation" (
    "id" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,
    "receiverName" TEXT NOT NULL,
    "projectName" TEXT NOT NULL,
    "receiverRole" TEXT NOT NULL,
    "receiverLevel" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "message" TEXT,
    "status" "JoinRequestStatus" NOT NULL DEFAULT 'PENDING',
    "invitationCreatorTeamleadAvatar" TEXT NOT NULL,
    "invitationCreatorTeamleadName" TEXT NOT NULL,
    "invitationCreatorTeamleadId" TEXT NOT NULL,

    CONSTRAINT "invitation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "join_requests" (
    "id" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,
    "receiverName" TEXT NOT NULL,
    "projectName" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "message" TEXT,
    "status" "JoinRequestStatus" NOT NULL DEFAULT 'PENDING',
    "requestDeveloperName" TEXT NOT NULL,
    "requestDeveloperPosition" "ParticipantPosition" NOT NULL,
    "requestDeveloperLevel" "UserLevel" NOT NULL,
    "requestDeveloperId" TEXT NOT NULL,

    CONSTRAINT "join_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,
    "senderId" TEXT,
    "type" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "priority" TEXT NOT NULL,
    "isRead" BOOLEAN NOT NULL DEFAULT false,
    "message" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "password_reset_tokens" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "used" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "password_reset_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "techStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "maxTeamCount" INTEGER NOT NULL DEFAULT 10,
    "currentTeamCount" INTEGER NOT NULL DEFAULT 0,
    "area" "Area" NOT NULL,
    "status" "ProjectStatus" NOT NULL DEFAULT 'ACTIVE',
    "pauseReason" TEXT,
    "rating" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "githubUrl" TEXT NOT NULL,
    "liveUrl" TEXT,
    "tasksTotal" INTEGER NOT NULL DEFAULT 0,
    "tasksCompleted" INTEGER NOT NULL DEFAULT 0,
    "progress" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "startedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "requiredRoles" JSONB[],
    "requirements" JSONB[],
    "teamleadCreatorId" TEXT NOT NULL,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "links" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "link" TEXT NOT NULL,
    "projectId" TEXT,

    CONSTRAINT "links_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_participants" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "position" "ParticipantPosition" NOT NULL,
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "leftAt" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',

    CONSTRAINT "project_participants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "refreshToken" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "deviceName" TEXT NOT NULL DEFAULT 'Unknown Device',
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "refreshToken_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "revokedToken" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "userId" TEXT,
    "revokedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "revokedToken_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "github" TEXT,
    "avatar" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'DEVELOPER',
    "rating" INTEGER NOT NULL DEFAULT 0,
    "techStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "location" TEXT,
    "experience" INTEGER NOT NULL DEFAULT 0,
    "isBusy" BOOLEAN NOT NULL DEFAULT false,
    "completedProjectsCount" INTEGER NOT NULL DEFAULT 0,
    "level" "Userlevel" NOT NULL DEFAULT 'JUNIOR',
    "bio" TEXT,
    "reviewsCount" INTEGER NOT NULL DEFAULT 0,
    "myWebSite" TEXT,
    "languages" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "age" TEXT,
    "specialization" TEXT,
    "education" JSONB NOT NULL DEFAULT '{}',
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "teamlead_projects_details" (
    "id" TEXT NOT NULL,
    "teamlead_UserId" TEXT NOT NULL,
    "teamlead_ProjectId" TEXT NOT NULL,
    "teamlead_ProjectName" TEXT NOT NULL,
    "teamlead_ProjectDescription" TEXT NOT NULL,
    "teamlead_ProjectStatus" "ProjectStatus" NOT NULL DEFAULT 'ACTIVE',
    "teamlead_ProjectGitHubUrl" TEXT NOT NULL,
    "teamlead_ProjectLiveUrl" TEXT,
    "teamlead_ProjectStack" TEXT[],
    "teamlead_SelfReview" TEXT,
    "teamlead_ProjectMentorMark" DOUBLE PRECISION,
    "teamlead_ProjectMentorReview" JSONB NOT NULL DEFAULT '{}',
    "teamlead_ProjectTeamReviews" JSONB[] DEFAULT ARRAY[]::JSONB[],
    "teamlead_ProjectTeamMark" DOUBLE PRECISION DEFAULT 0,
    "teamlead_ProjectTotalCheckedPR" INTEGER NOT NULL DEFAULT 0,
    "teamlead_ProjectTasksCount" INTEGER NOT NULL DEFAULT 0,
    "teamlead_ProjectTasksCompleted" INTEGER NOT NULL DEFAULT 0,
    "teamlead_ProjectCodeReviewsDone" INTEGER NOT NULL DEFAULT 0,
    "teamlead_ProjectTotalPRsChecked" INTEGER NOT NULL DEFAULT 0,
    "teamlead_ProjectTeamSize" INTEGER NOT NULL DEFAULT 0,
    "teamlead_ProjectTeamRetentionRate" DOUBLE PRECISION,
    "teamlead_ProjectOnTimeDeliveryRate" DOUBLE PRECISION,
    "teamlead_ProjectMeetingsConducted" INTEGER NOT NULL DEFAULT 0,
    "teamlead_ProjectCompletionRate" DOUBLE PRECISION,
    "teamlead_ProjectPausedReason" TEXT,
    "teamlead_ProjectCreatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "teamlead_ProjectCompletedAt" TIMESTAMP(3),
    "teamlead_ProjectPausedAt" TIMESTAMP(3),
    "teamlead_ProjectResumedAt" TIMESTAMP(3),

    CONSTRAINT "teamlead_projects_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "developer_projects_details" (
    "id" TEXT NOT NULL,
    "developer_ProjectId" TEXT NOT NULL,
    "developer_UserId" TEXT NOT NULL,
    "developer_UserStatus" "Developer_UserStatus" NOT NULL,
    "developer_UserKickOutReason" TEXT,
    "developer_UserLeftOutReason" TEXT,
    "developer_ProjectName" TEXT NOT NULL,
    "developer_ProjectDescription" TEXT NOT NULL,
    "developer_ProjectStatus" TEXT NOT NULL DEFAULT 'ACTIVE',
    "developer_TeamSize" INTEGER NOT NULL DEFAULT 0,
    "developer_GithubRepo" TEXT,
    "developer_ProjectCreatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "developer_ProjectCompletedAt" TIMESTAMP(3),
    "developer_MentorReview" TEXT,
    "developer_ProjectTeamleadMark" INTEGER,
    "developer_TeamleadReview" TEXT,
    "developer_MyContribution" TEXT,
    "developer_ProjectTechStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "developer_TotalPR" INTEGER NOT NULL DEFAULT 0,
    "developer_TasksCompleted" INTEGER NOT NULL DEFAULT 0,
    "developer_TaskCompletionPercentage" INTEGER NOT NULL DEFAULT 0,
    "developer_TasksTotal" INTEGER NOT NULL DEFAULT 0,
    "developer_CommitsCount" INTEGER NOT NULL DEFAULT 0,
    "developer_CommentsCount" INTEGER NOT NULL DEFAULT 0,
    "developer_CodeQualityScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_ProblemSolving" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Communication" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Accomplishments" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "developer_TechStackUsed" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "developer_TeamActivity" JSONB,
    "developer_CompletionRate" DOUBLE PRECISION,
    "developer_SelfReview" TEXT,
    "developer_TasksAssigned" INTEGER NOT NULL DEFAULT 0,
    "developer_TasksOverdue" INTEGER NOT NULL DEFAULT 0,
    "developer_PrsCreated" INTEGER NOT NULL DEFAULT 0,
    "developer_PrsMerged" INTEGER NOT NULL DEFAULT 0,
    "developer_TeamReviews" JSONB[] DEFAULT ARRAY[]::JSONB[],
    "developer_Comment" TEXT,
    "developer_Technical" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Motivation" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Learning" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Independence" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Responsibility" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Teamwork" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_TaskCompletionPercentag" INTEGER NOT NULL DEFAULT 0,
    "developer_PausedReason" TEXT,

    CONSTRAINT "developer_projects_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mentor_projects_details" (
    "id" TEXT NOT NULL,
    "mentor_ProjectId" TEXT NOT NULL,
    "mentor_UserId" TEXT NOT NULL,
    "mentor_ProjectName" TEXT NOT NULL,
    "mentor_ProjectDescription" TEXT NOT NULL,
    "mentor_ProjectStatus" TEXT NOT NULL DEFAULT 'ACTIVE',
    "mentor_TeamList" JSONB NOT NULL,
    "mentor_TeamSize" INTEGER NOT NULL DEFAULT 0,
    "mentor_GithubRepo" TEXT,
    "mentor_CreatedAt" TIMESTAMP(3) NOT NULL,
    "mentor_CompletedAt" TIMESTAMP(3),
    "mentor_MentorMark" DOUBLE PRECISION,
    "mentor_MentorReview" TEXT,
    "mentor_TeamleadReview" TEXT,
    "mentor_TeamReviews" JSONB[] DEFAULT ARRAY[]::JSONB[],
    "mentor_ArchitectureReviews" INTEGER NOT NULL DEFAULT 0,
    "mentor_CodeReviewsDone" INTEGER NOT NULL DEFAULT 0,
    "mentor_TotalAdvicesGiven" INTEGER NOT NULL DEFAULT 0,
    "mentor_MeetingsConducted" INTEGER NOT NULL DEFAULT 0,
    "mentor_TeamSatisfaction" DOUBLE PRECISION,
    "mentor_AverageTeamImprovement" DOUBLE PRECISION,
    "mentor_TeamGrowth" DOUBLE PRECISION,
    "mentor_ProjectCompletionRate" DOUBLE PRECISION,
    "mentor_TasksCompleted" INTEGER NOT NULL DEFAULT 0,
    "mentor_TasksTotal" INTEGER NOT NULL DEFAULT 0,
    "mentor_TotalPRsChecked" INTEGER NOT NULL DEFAULT 0,
    "mentor_SelfReview" TEXT,
    "mentor_ProjectTechStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "mentor_ProjectStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "mentor_ProjectCreatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "mentor_ProjectCompletedAt" TIMESTAMP(3),

    CONSTRAINT "mentor_projects_details_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "employer_profiles_userId_key" ON "employer_profiles"("userId");

-- CreateIndex
CREATE INDEX "vacancies_employerId_status_idx" ON "vacancies"("employerId", "status");

-- CreateIndex
CREATE INDEX "vacancy_applications_vacancyId_status_idx" ON "vacancy_applications"("vacancyId", "status");

-- CreateIndex
CREATE INDEX "invitation_receiverId_idx" ON "invitation"("receiverId");

-- CreateIndex
CREATE INDEX "join_requests_receiverId_idx" ON "join_requests"("receiverId");

-- CreateIndex
CREATE INDEX "notifications_receiverId_type_idx" ON "notifications"("receiverId", "type");

-- CreateIndex
CREATE UNIQUE INDEX "password_reset_tokens_token_key" ON "password_reset_tokens"("token");

-- CreateIndex
CREATE INDEX "password_reset_tokens_token_idx" ON "password_reset_tokens"("token");

-- CreateIndex
CREATE INDEX "project_participants_userId_idx" ON "project_participants"("userId");

-- CreateIndex
CREATE INDEX "project_participants_projectId_idx" ON "project_participants"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "project_participants_projectId_userId_key" ON "project_participants"("projectId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "refreshToken_token_key" ON "refreshToken"("token");

-- CreateIndex
CREATE INDEX "refreshToken_userId_idx" ON "refreshToken"("userId");

-- CreateIndex
CREATE INDEX "refreshToken_token_idx" ON "refreshToken"("token");

-- CreateIndex
CREATE UNIQUE INDEX "revokedToken_token_key" ON "revokedToken"("token");

-- CreateIndex
CREATE INDEX "revokedToken_token_idx" ON "revokedToken"("token");

-- CreateIndex
CREATE INDEX "revokedToken_expiresAt_idx" ON "revokedToken"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- AddForeignKey
ALTER TABLE "vacancies" ADD CONSTRAINT "vacancies_employerId_fkey" FOREIGN KEY ("employerId") REFERENCES "employer_profiles"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employer_projects" ADD CONSTRAINT "employer_projects_employerId_fkey" FOREIGN KEY ("employerId") REFERENCES "employer_profiles"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vacancy_applications" ADD CONSTRAINT "vacancy_applications_vacancyId_fkey" FOREIGN KEY ("vacancyId") REFERENCES "vacancies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vacancy_applications" ADD CONSTRAINT "vacancy_applications_candidateId_fkey" FOREIGN KEY ("candidateId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invitation" ADD CONSTRAINT "invitation_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invitation" ADD CONSTRAINT "invitation_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_requests" ADD CONSTRAINT "join_requests_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_requests" ADD CONSTRAINT "join_requests_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "password_reset_tokens" ADD CONSTRAINT "password_reset_tokens_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "links" ADD CONSTRAINT "links_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_participants" ADD CONSTRAINT "project_participants_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_participants" ADD CONSTRAINT "project_participants_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "refreshToken" ADD CONSTRAINT "refreshToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "teamlead_projects_details" ADD CONSTRAINT "teamlead_projects_details_teamlead_UserId_fkey" FOREIGN KEY ("teamlead_UserId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "developer_projects_details" ADD CONSTRAINT "developer_projects_details_developer_UserId_fkey" FOREIGN KEY ("developer_UserId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mentor_projects_details" ADD CONSTRAINT "mentor_projects_details_mentor_UserId_fkey" FOREIGN KEY ("mentor_UserId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
