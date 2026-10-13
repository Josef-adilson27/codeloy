/*
  Warnings:

  - You are about to drop the column `developer_Comment` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_PrsCreated` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_PrsMerged` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_TaskCompletionPercentag` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `developer_TasksTotal` on the `developer_projects_details` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "developer_projects_details" DROP CONSTRAINT "developer_projects_details_developer_ProjectId_fkey";

-- DropForeignKey
ALTER TABLE "developer_projects_details" DROP CONSTRAINT "developer_projects_details_developer_UserId_fkey";

-- DropIndex
DROP INDEX "developer_projects_details_developer_ProjectId_key";

-- DropIndex
DROP INDEX "developer_projects_details_developer_UserId_key";

-- AlterTable
ALTER TABLE "developer_projects_details" DROP COLUMN "developer_Comment",
DROP COLUMN "developer_PrsCreated",
DROP COLUMN "developer_PrsMerged",
DROP COLUMN "developer_TaskCompletionPercentag",
DROP COLUMN "developer_TasksTotal";

-- AddForeignKey
ALTER TABLE "developer_projects_details" ADD CONSTRAINT "developer_projects_details_developer_UserId_fkey" FOREIGN KEY ("developer_UserId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "developer_projects_details" ADD CONSTRAINT "developer_projects_details_developer_ProjectId_fkey" FOREIGN KEY ("developer_ProjectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
