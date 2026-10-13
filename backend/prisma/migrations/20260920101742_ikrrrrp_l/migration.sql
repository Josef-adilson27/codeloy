/*
  Warnings:

  - The primary key for the `developer_projects_details` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `developer_Comment` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_CompletionRate` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_MentorReview` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_ProjectTeamleadMark` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_PrsCreated` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_PrsMerged` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_TaskCompletionPercentag` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_TasksTotal` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_TeamActivity` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `requirements` on the `projects` table. All the data in the column will be lost.
  - The required column `d` was added to the `developer_projects_details` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.

*/
-- AlterEnum
ALTER TYPE "Developer_UserStatus" ADD VALUE 'COMPLETED';

-- DropForeignKey
ALTER TABLE "developer_projects_details" DROP CONSTRAINT "developer_projects_details_developer_ProjectId_fkey";

-- DropForeignKey
ALTER TABLE "developer_projects_details" DROP CONSTRAINT "developer_projects_details_developer_UserId_fkey";

-- DropForeignKey
ALTER TABLE "join_request" DROP CONSTRAINT "join_request_projectId_fkey";

-- DropIndex
DROP INDEX "developer_projects_details_developer_ProjectId_key";

-- DropIndex
DROP INDEX "developer_projects_details_developer_UserId_key";

-- AlterTable
ALTER TABLE "developer_projects_details" DROP CONSTRAINT "developer_projects_details_pkey",
DROP COLUMN "developer_Comment",
DROP COLUMN "developer_CompletionRate",
DROP COLUMN "developer_MentorReview",
DROP COLUMN "developer_ProjectTeamleadMark",
DROP COLUMN "developer_PrsCreated",
DROP COLUMN "developer_PrsMerged",
DROP COLUMN "developer_TaskCompletionPercentag",
DROP COLUMN "developer_TasksTotal",
DROP COLUMN "developer_TeamActivity",
DROP COLUMN "id",
ADD COLUMN     "d" TEXT NOT NULL,
ADD CONSTRAINT "developer_projects_details_pkey" PRIMARY KEY ("d");

-- AlterTable
ALTER TABLE "join_request" ALTER COLUMN "projectId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "notifications" ADD COLUMN     "projectId" TEXT;

-- AlterTable
ALTER TABLE "projects" DROP COLUMN "requirements";

-- AddForeignKey
ALTER TABLE "join_request" ADD CONSTRAINT "join_request_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "developer_projects_details" ADD CONSTRAINT "developer_projects_details_developer_UserId_fkey" FOREIGN KEY ("developer_UserId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "developer_projects_details" ADD CONSTRAINT "developer_projects_details_developer_ProjectId_fkey" FOREIGN KEY ("developer_ProjectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
