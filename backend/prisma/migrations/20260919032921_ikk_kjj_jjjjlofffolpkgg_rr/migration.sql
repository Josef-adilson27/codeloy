/*
  Warnings:

  - You are about to drop the column `teamlead_ProjectDescription` on the `teamlead_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `teamlead_ProjectGitHubUrl` on the `teamlead_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `teamlead_ProjectLiveUrl` on the `teamlead_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `teamlead_ProjectName` on the `teamlead_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `teamlead_ProjectStack` on the `teamlead_projects_details` table. All the data in the column will be lost.
  - The `teamlead_ProjectStatus` column on the `teamlead_projects_details` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[developer_ProjectId]` on the table `developer_projects_details` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[developer_UserId]` on the table `developer_projects_details` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[mentor_ProjectId]` on the table `mentor_projects_details` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[mentor_UserId]` on the table `mentor_projects_details` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[teamlead_UserId]` on the table `teamlead_projects_details` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[teamlead_ProjectId]` on the table `teamlead_projects_details` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "DetailedProjectStatus" AS ENUM ('ACTIVE', 'COMPLETED', 'PAUSED', 'LEFT');

-- DropIndex
DROP INDEX "developer_projects_details_developer_UserId_developer_Proje_key";

-- AlterTable
ALTER TABLE "teamlead_projects_details" DROP COLUMN "teamlead_ProjectDescription",
DROP COLUMN "teamlead_ProjectGitHubUrl",
DROP COLUMN "teamlead_ProjectLiveUrl",
DROP COLUMN "teamlead_ProjectName",
DROP COLUMN "teamlead_ProjectStack",
DROP COLUMN "teamlead_ProjectStatus",
ADD COLUMN     "teamlead_ProjectStatus" "DetailedProjectStatus" NOT NULL DEFAULT 'ACTIVE';

-- CreateIndex
CREATE UNIQUE INDEX "developer_projects_details_developer_ProjectId_key" ON "developer_projects_details"("developer_ProjectId");

-- CreateIndex
CREATE UNIQUE INDEX "developer_projects_details_developer_UserId_key" ON "developer_projects_details"("developer_UserId");

-- CreateIndex
CREATE UNIQUE INDEX "mentor_projects_details_mentor_ProjectId_key" ON "mentor_projects_details"("mentor_ProjectId");

-- CreateIndex
CREATE UNIQUE INDEX "mentor_projects_details_mentor_UserId_key" ON "mentor_projects_details"("mentor_UserId");

-- CreateIndex
CREATE UNIQUE INDEX "teamlead_projects_details_teamlead_UserId_key" ON "teamlead_projects_details"("teamlead_UserId");

-- CreateIndex
CREATE UNIQUE INDEX "teamlead_projects_details_teamlead_ProjectId_key" ON "teamlead_projects_details"("teamlead_ProjectId");

-- AddForeignKey
ALTER TABLE "teamlead_projects_details" ADD CONSTRAINT "teamlead_projects_details_teamlead_ProjectId_fkey" FOREIGN KEY ("teamlead_ProjectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "developer_projects_details" ADD CONSTRAINT "developer_projects_details_developer_ProjectId_fkey" FOREIGN KEY ("developer_ProjectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mentor_projects_details" ADD CONSTRAINT "mentor_projects_details_mentor_ProjectId_fkey" FOREIGN KEY ("mentor_ProjectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
