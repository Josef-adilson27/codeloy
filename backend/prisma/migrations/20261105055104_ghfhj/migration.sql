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
CREATE TYPE "ProjectStatus" AS ENUM ('ACTIVE', 'COMPLETED', 'PAUSED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "UserLevel" AS ENUM ('JUNIOR', 'MIDDLE', 'SENIOR', 'LEAD', 'ARCHTECT');

-- CreateEnum
CREATE TYPE "ProjectLevel" AS ENUM ('JUNIOR', 'MIDDLE', 'SENIOR');

-- CreateEnum
CREATE TYPE "TaskStatus" AS ENUM ('BACKLOG', 'TODO', 'IN_PROGRESS', 'REVIEW', 'COMPLETED', 'OVERDUE', 'DEFERRED');

-- CreateEnum
CREATE TYPE "TaskPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'URGENT');

-- CreateEnum
CREATE TYPE "Developer_UserStatus" AS ENUM ('ACTIVE', 'KICKED_OUT', 'LEFT', 'COMPLETED');

-- CreateEnum
CREATE TYPE "PullRequestStatus" AS ENUM ('OPEN', 'REVIEW', 'MERGED', 'CLOSED');

-- CreateEnum
CREATE TYPE "ReviewTargetType" AS ENUM ('USER', 'PROJECT');

-- CreateEnum
CREATE TYPE "Userlevel" AS ENUM ('JUNIOR', 'MIDDLE', 'SENIOR', 'LEAD', 'ARCHTECT');

-- CreateEnum
CREATE TYPE "UserPosition" AS ENUM ('FRONTEND_DEVELOPER', 'BACKEND_DEVELOPER', 'FULLSTACK_DEVELOPER', 'MOBILE_DEVELOPER', 'DEVOPS_ENGINEER', 'QA_ENGINEER', 'SECURITY_ENGINEER', 'UI_UX_DESIGNER', 'GRAPHIC_DESIGNER', 'PRODUCT_DESIGNER', 'DATA_ANALYST', 'DATA_SCIENTIST', 'DATA_ENGINEER', 'PROJECT_MANAGER', 'PRODUCT_OWNER', 'SCRUM_MASTER', 'TEAM_LEAD', 'TECH_LEAD', 'MENTOR', 'TECH_MENTOR', 'BUSINESS_ANALYST', 'SYSTEMS_ANALYST', 'TECHNICAL_WRITER', 'CONTENT_MANAGER', 'MARKETING_SPECIALIST', 'SEO_SPECIALIST', 'SUPPORT_ENGINEER', 'CUSTOMER_SUCCESS');

-- CreateEnum
CREATE TYPE "JoinRequestType" AS ENUM ('JOIN_REQUEST', 'INVITING_REQUEST');

-- CreateEnum
CREATE TYPE "JoinRequestStatus" AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "ProjectMessageType" AS ENUM ('TEXT', 'IMAGE', 'FILE');

-- CreateEnum
CREATE TYPE "VoteStatus" AS ENUM ('OPEN_FOR_TEAMLEAD', 'PICKED_BY_TEAMLEAD', 'LAUNCHED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "ProjectDetailstStatus" AS ENUM ('ACTIVE', 'COMPLETED', 'PAUSED', 'LEFT');

-- CreateEnum
CREATE TYPE "UserVideoType" AS ENUM ('MOCK_INTERVIEW', 'TASK_SOLVING', 'TUTORIAL', 'PET_PROJECT', 'MENTOR_SESSION', 'TALK', 'OTHER');

-- CreateTable
CREATE TABLE "task_messages" (
    "id" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "task_messages_pkey" PRIMARY KEY ("id")
);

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
CREATE TABLE "join_invitation" (
    "id" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "userPosition" "UserPosition" NOT NULL,
    "projectId" TEXT NOT NULL,
    "message" TEXT,
    "status" "JoinRequestStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "join_invitation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "join_request" (
    "id" TEXT NOT NULL,
    "projectName" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "message" TEXT,
    "status" "JoinRequestStatus" NOT NULL DEFAULT 'PENDING',
    "senderDeveloperPosition" "UserPosition" NOT NULL,
    "senderId" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,

    CONSTRAINT "join_request_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "projectId" TEXT,
    "url" TEXT,
    "type" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "priority" TEXT NOT NULL,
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
CREATE TABLE "photos" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "discription" TEXT,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "photos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "photo_likes" (
    "id" TEXT NOT NULL,
    "photoId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "photo_likes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "photo_comments" (
    "id" TEXT NOT NULL,
    "photoId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "photo_comments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id" TEXT NOT NULL,
    "lastTaskNumber" INTEGER NOT NULL DEFAULT 0,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "techStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "maxTeamCount" INTEGER NOT NULL DEFAULT 10,
    "currentTeamCount" INTEGER NOT NULL DEFAULT 0,
    "teamleadId" TEXT NOT NULL,
    "area" TEXT NOT NULL,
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
CREATE TABLE "project_messages" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "text" TEXT,
    "imageUrl" TEXT,
    "imagePublicId" TEXT,
    "type" "ProjectMessageType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "replyToId" TEXT,
    "fileUrl" TEXT,
    "filePublicId" TEXT,
    "fileName" TEXT,
    "fileSize" INTEGER,
    "fileMimeType" TEXT,

    CONSTRAINT "project_messages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "message_reactions" (
    "id" TEXT NOT NULL,
    "messageId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "emoji" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "message_reactions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_participants" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "position" "UserPosition" NOT NULL,
    "role" "UserRole" NOT NULL,
    "level" "UserLevel" NOT NULL,
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "leftAt" TIMESTAMP(3),
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',

    CONSTRAINT "project_participants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_required_roles" (
    "id" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "level" "UserLevel" NOT NULL,
    "techStack" TEXT[],
    "count" INTEGER NOT NULL DEFAULT 1,
    "filledCount" INTEGER NOT NULL DEFAULT 0,
    "requirements" TEXT,
    "projectId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_required_roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "voting_projects" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "techStack" TEXT[],
    "votes" INTEGER NOT NULL,
    "status" "VoteStatus" NOT NULL DEFAULT 'OPEN_FOR_TEAMLEAD',
    "archivedAt" TIMESTAMP(3),
    "initiatorId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "unassignedSince" TIMESTAMP(3),

    CONSTRAINT "voting_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_votes" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "votingProjectId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_votes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "voting_project_comments" (
    "id" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "votingProjectId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "parentId" TEXT,

    CONSTRAINT "voting_project_comments_pkey" PRIMARY KEY ("id")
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
CREATE TABLE "tasks" (
    "id" TEXT NOT NULL,
    "taskNumber" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "creatorId" TEXT NOT NULL,
    "dueDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "completedAt" TIMESTAMP(3),
    "estimatedHours" DOUBLE PRECISION,
    "commentsCount" INTEGER NOT NULL DEFAULT 0,
    "attachmentsCount" INTEGER NOT NULL DEFAULT 0,
    "technologies" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "links" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "status" "TaskStatus" NOT NULL DEFAULT 'TODO',
    "priority" "TaskPriority" NOT NULL DEFAULT 'MEDIUM',
    "area" TEXT,
    "projectId" TEXT NOT NULL,
    "assigneeId" TEXT,
    "isOverdue" BOOLEAN NOT NULL,

    CONSTRAINT "tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "task_comments" (
    "id" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "parentId" TEXT,

    CONSTRAINT "task_comments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "task_history" (
    "id" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,
    "changedBy" TEXT NOT NULL,
    "fieldName" TEXT NOT NULL,
    "oldValue" TEXT,
    "newValue" TEXT,
    "changedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "task_history_pkey" PRIMARY KEY ("id")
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
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "teamlead_projects_details" (
    "id" TEXT NOT NULL,
    "teamlead_UserId" TEXT NOT NULL,
    "teamlead_ProjectId" TEXT NOT NULL,
    "teamlead_ProjectStatus" "ProjectDetailstStatus" NOT NULL DEFAULT 'ACTIVE',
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
    "developer_UserKickOutReason" TEXT,
    "developer_UserLeftOutReason" TEXT,
    "developer_PausedReason" TEXT,
    "developer_ProjectStatus" "ProjectDetailstStatus" NOT NULL DEFAULT 'ACTIVE',
    "developer_UserStatus" "Developer_UserStatus" NOT NULL,
    "developer_ProjectName" TEXT NOT NULL,
    "developer_ProjectDescription" TEXT NOT NULL,
    "developer_TeamSize" INTEGER NOT NULL DEFAULT 0,
    "developer_GithubRepo" TEXT,
    "developer_ProjectTechStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "developer_ProjectCreatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "developer_ProjectCompletedAt" TIMESTAMP(3),
    "developer_TotalPR" INTEGER NOT NULL DEFAULT 0,
    "developer_TasksAssigned" INTEGER NOT NULL DEFAULT 0,
    "developer_TasksCompleted" INTEGER NOT NULL DEFAULT 0,
    "developer_TasksOverdue" INTEGER NOT NULL DEFAULT 0,
    "developer_TaskCompletionPercentage" INTEGER NOT NULL DEFAULT 0,
    "developer_CommitsCount" INTEGER NOT NULL DEFAULT 0,
    "developer_CommentsCount" INTEGER NOT NULL DEFAULT 0,
    "developer_Accomplishments" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "developer_TechStackUsed" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "developer_Technical" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Motivation" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Learning" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Independence" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Responsibility" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Teamwork" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_CodeQualityScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_ProblemSolving" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_Communication" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "developer_TeamleadReview" TEXT,
    "developer_SelfReview" TEXT,
    "developer_MyContribution" TEXT,
    "developer_TeamReviews" JSONB[] DEFAULT ARRAY[]::JSONB[],

    CONSTRAINT "developer_projects_details_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mentor_projects_details" (
    "id" TEXT NOT NULL,
    "mentor_ProjectId" TEXT NOT NULL,
    "mentor_UserId" TEXT NOT NULL,
    "mentor_ProjectName" TEXT NOT NULL,
    "mentor_ProjectDescription" TEXT NOT NULL,
    "mentor_ProjectStatus" "ProjectDetailstStatus" NOT NULL DEFAULT 'ACTIVE',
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

-- CreateTable
CREATE TABLE "experiences" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "companyLogo" TEXT,
    "companyUrl" TEXT,
    "position" TEXT NOT NULL,
    "location" TEXT,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "isCurrent" BOOLEAN NOT NULL DEFAULT false,
    "description" TEXT,
    "techStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "experiences_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_videos" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "youtubeId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "thumbnail" TEXT NOT NULL,
    "duration" INTEGER NOT NULL DEFAULT 0,
    "videoType" "UserVideoType" NOT NULL DEFAULT 'OTHER',
    "viewsCount" INTEGER NOT NULL DEFAULT 0,
    "likesCount" INTEGER NOT NULL DEFAULT 0,
    "commentsCount" INTEGER NOT NULL DEFAULT 0,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "isVisible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_videos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "task_messages_taskId_idx" ON "task_messages"("taskId");

-- CreateIndex
CREATE INDEX "task_messages_createdAt_idx" ON "task_messages"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "employer_profiles_userId_key" ON "employer_profiles"("userId");

-- CreateIndex
CREATE INDEX "vacancies_employerId_status_idx" ON "vacancies"("employerId", "status");

-- CreateIndex
CREATE INDEX "vacancy_applications_vacancyId_status_idx" ON "vacancy_applications"("vacancyId", "status");

-- CreateIndex
CREATE INDEX "join_invitation_receiverId_idx" ON "join_invitation"("receiverId");

-- CreateIndex
CREATE INDEX "join_invitation_senderId_idx" ON "join_invitation"("senderId");

-- CreateIndex
CREATE INDEX "join_invitation_projectId_idx" ON "join_invitation"("projectId");

-- CreateIndex
CREATE INDEX "join_request_receiverId_idx" ON "join_request"("receiverId");

-- CreateIndex
CREATE INDEX "join_request_senderId_idx" ON "join_request"("senderId");

-- CreateIndex
CREATE INDEX "join_request_projectId_idx" ON "join_request"("projectId");

-- CreateIndex
CREATE INDEX "notifications_receiverId_idx" ON "notifications"("receiverId");

-- CreateIndex
CREATE INDEX "notifications_senderId_idx" ON "notifications"("senderId");

-- CreateIndex
CREATE INDEX "notifications_receiverId_createdAt_idx" ON "notifications"("receiverId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "password_reset_tokens_token_key" ON "password_reset_tokens"("token");

-- CreateIndex
CREATE INDEX "password_reset_tokens_token_idx" ON "password_reset_tokens"("token");

-- CreateIndex
CREATE INDEX "photos_userId_idx" ON "photos"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "photo_likes_photoId_userId_key" ON "photo_likes"("photoId", "userId");

-- CreateIndex
CREATE INDEX "photo_comments_photoId_idx" ON "photo_comments"("photoId");

-- CreateIndex
CREATE INDEX "project_messages_projectId_idx" ON "project_messages"("projectId");

-- CreateIndex
CREATE INDEX "project_messages_createdAt_idx" ON "project_messages"("createdAt");

-- CreateIndex
CREATE INDEX "message_reactions_messageId_idx" ON "message_reactions"("messageId");

-- CreateIndex
CREATE UNIQUE INDEX "message_reactions_messageId_userId_emoji_key" ON "message_reactions"("messageId", "userId", "emoji");

-- CreateIndex
CREATE INDEX "project_participants_userId_idx" ON "project_participants"("userId");

-- CreateIndex
CREATE INDEX "project_participants_projectId_idx" ON "project_participants"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "project_participants_projectId_userId_key" ON "project_participants"("projectId", "userId");

-- CreateIndex
CREATE INDEX "project_required_roles_projectId_idx" ON "project_required_roles"("projectId");

-- CreateIndex
CREATE INDEX "project_required_roles_position_level_idx" ON "project_required_roles"("position", "level");

-- CreateIndex
CREATE INDEX "voting_projects_status_idx" ON "voting_projects"("status");

-- CreateIndex
CREATE UNIQUE INDEX "project_votes_votingProjectId_userId_key" ON "project_votes"("votingProjectId", "userId");

-- CreateIndex
CREATE INDEX "voting_project_comments_votingProjectId_idx" ON "voting_project_comments"("votingProjectId");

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
CREATE INDEX "tasks_projectId_taskNumber_idx" ON "tasks"("projectId", "taskNumber");

-- CreateIndex
CREATE INDEX "tasks_projectId_idx" ON "tasks"("projectId");

-- CreateIndex
CREATE INDEX "tasks_assigneeId_idx" ON "tasks"("assigneeId");

-- CreateIndex
CREATE INDEX "tasks_status_idx" ON "tasks"("status");

-- CreateIndex
CREATE INDEX "tasks_priority_idx" ON "tasks"("priority");

-- CreateIndex
CREATE INDEX "tasks_area_idx" ON "tasks"("area");

-- CreateIndex
CREATE INDEX "tasks_dueDate_idx" ON "tasks"("dueDate");

-- CreateIndex
CREATE UNIQUE INDEX "tasks_projectId_taskNumber_key" ON "tasks"("projectId", "taskNumber");

-- CreateIndex
CREATE INDEX "task_comments_taskId_idx" ON "task_comments"("taskId");

-- CreateIndex
CREATE INDEX "task_history_taskId_changedAt_idx" ON "task_history"("taskId", "changedAt");

-- CreateIndex
CREATE INDEX "task_history_changedBy_idx" ON "task_history"("changedBy");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "developer_projects_details_developer_ProjectId_developer_Us_key" ON "developer_projects_details"("developer_ProjectId", "developer_UserId");

-- CreateIndex
CREATE UNIQUE INDEX "mentor_projects_details_mentor_ProjectId_key" ON "mentor_projects_details"("mentor_ProjectId");

-- CreateIndex
CREATE UNIQUE INDEX "mentor_projects_details_mentor_UserId_key" ON "mentor_projects_details"("mentor_UserId");

-- CreateIndex
CREATE INDEX "experiences_userId_isCurrent_idx" ON "experiences"("userId", "isCurrent");

-- CreateIndex
CREATE INDEX "experiences_userId_startDate_idx" ON "experiences"("userId", "startDate");

-- CreateIndex
CREATE INDEX "user_videos_userId_createdAt_idx" ON "user_videos"("userId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "user_videos_userId_youtubeId_key" ON "user_videos"("userId", "youtubeId");

-- AddForeignKey
ALTER TABLE "task_messages" ADD CONSTRAINT "task_messages_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_messages" ADD CONSTRAINT "task_messages_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vacancies" ADD CONSTRAINT "vacancies_employerId_fkey" FOREIGN KEY ("employerId") REFERENCES "employer_profiles"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employer_projects" ADD CONSTRAINT "employer_projects_employerId_fkey" FOREIGN KEY ("employerId") REFERENCES "employer_profiles"("userId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vacancy_applications" ADD CONSTRAINT "vacancy_applications_vacancyId_fkey" FOREIGN KEY ("vacancyId") REFERENCES "vacancies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vacancy_applications" ADD CONSTRAINT "vacancy_applications_candidateId_fkey" FOREIGN KEY ("candidateId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_invitation" ADD CONSTRAINT "join_invitation_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_invitation" ADD CONSTRAINT "join_invitation_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_invitation" ADD CONSTRAINT "join_invitation_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_request" ADD CONSTRAINT "join_request_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_request" ADD CONSTRAINT "join_request_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_request" ADD CONSTRAINT "join_request_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "password_reset_tokens" ADD CONSTRAINT "password_reset_tokens_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "photos" ADD CONSTRAINT "photos_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "photo_likes" ADD CONSTRAINT "photo_likes_photoId_fkey" FOREIGN KEY ("photoId") REFERENCES "photos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "photo_likes" ADD CONSTRAINT "photo_likes_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "photo_comments" ADD CONSTRAINT "photo_comments_photoId_fkey" FOREIGN KEY ("photoId") REFERENCES "photos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "photo_comments" ADD CONSTRAINT "photo_comments_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "links" ADD CONSTRAINT "links_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_messages" ADD CONSTRAINT "project_messages_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_messages" ADD CONSTRAINT "project_messages_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_messages" ADD CONSTRAINT "project_messages_replyToId_fkey" FOREIGN KEY ("replyToId") REFERENCES "project_messages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "message_reactions" ADD CONSTRAINT "message_reactions_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES "project_messages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "message_reactions" ADD CONSTRAINT "message_reactions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_participants" ADD CONSTRAINT "project_participants_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_participants" ADD CONSTRAINT "project_participants_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_required_roles" ADD CONSTRAINT "project_required_roles_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "voting_projects" ADD CONSTRAINT "voting_projects_initiatorId_fkey" FOREIGN KEY ("initiatorId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_votes" ADD CONSTRAINT "project_votes_votingProjectId_fkey" FOREIGN KEY ("votingProjectId") REFERENCES "voting_projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_votes" ADD CONSTRAINT "project_votes_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "voting_project_comments" ADD CONSTRAINT "voting_project_comments_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "voting_project_comments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "voting_project_comments" ADD CONSTRAINT "voting_project_comments_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "voting_project_comments" ADD CONSTRAINT "voting_project_comments_votingProjectId_fkey" FOREIGN KEY ("votingProjectId") REFERENCES "voting_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "refreshToken" ADD CONSTRAINT "refreshToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_assigneeId_fkey" FOREIGN KEY ("assigneeId") REFERENCES "project_participants"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_comments" ADD CONSTRAINT "task_comments_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "task_comments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_comments" ADD CONSTRAINT "task_comments_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_comments" ADD CONSTRAINT "task_comments_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_history" ADD CONSTRAINT "task_history_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_history" ADD CONSTRAINT "task_history_changedBy_fkey" FOREIGN KEY ("changedBy") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "teamlead_projects_details" ADD CONSTRAINT "teamlead_projects_details_teamlead_UserId_fkey" FOREIGN KEY ("teamlead_UserId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "teamlead_projects_details" ADD CONSTRAINT "teamlead_projects_details_teamlead_ProjectId_fkey" FOREIGN KEY ("teamlead_ProjectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "developer_projects_details" ADD CONSTRAINT "developer_projects_details_developer_UserId_fkey" FOREIGN KEY ("developer_UserId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "developer_projects_details" ADD CONSTRAINT "developer_projects_details_developer_ProjectId_fkey" FOREIGN KEY ("developer_ProjectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mentor_projects_details" ADD CONSTRAINT "mentor_projects_details_mentor_ProjectId_fkey" FOREIGN KEY ("mentor_ProjectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mentor_projects_details" ADD CONSTRAINT "mentor_projects_details_mentor_UserId_fkey" FOREIGN KEY ("mentor_UserId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "experiences" ADD CONSTRAINT "experiences_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_videos" ADD CONSTRAINT "user_videos_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
