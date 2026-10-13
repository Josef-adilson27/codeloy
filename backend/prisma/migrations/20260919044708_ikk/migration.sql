/*
  Warnings:

  - You are about to drop the column `developer_UserStatus` on the `developer_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `mentor_ProjectDescription` on the `mentor_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `mentor_ProjectName` on the `mentor_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `mentor_ProjectStatus` on the `mentor_projects_details` table. All the data in the column will be lost.
  - You are about to drop the column `teamlead_ProjectStatus` on the `teamlead_projects_details` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[developer_ProjectId,developer_UserId]` on the table `developer_projects_details` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[teamlead_ProjectId,teamlead_UserId]` on the table `teamlead_projects_details` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `teamleadCreatorId` to the `projects` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "developer_projects_details" DROP COLUMN "developer_UserStatus";

-- AlterTable
ALTER TABLE "mentor_projects_details" DROP COLUMN "mentor_ProjectDescription",
DROP COLUMN "mentor_ProjectName",
DROP COLUMN "mentor_ProjectStatus";

-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "teamleadCreatorId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "teamlead_projects_details" DROP COLUMN "teamlead_ProjectStatus";

-- DropEnum
DROP TYPE "DetailedProjectStatus";

-- CreateIndex
CREATE UNIQUE INDEX "developer_projects_details_developer_ProjectId_developer_Us_key" ON "developer_projects_details"("developer_ProjectId", "developer_UserId");

-- CreateIndex
CREATE UNIQUE INDEX "teamlead_projects_details_teamlead_ProjectId_teamlead_UserI_key" ON "teamlead_projects_details"("teamlead_ProjectId", "teamlead_UserId");
