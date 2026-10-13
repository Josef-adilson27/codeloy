/*
  Warnings:

  - A unique constraint covering the columns `[developer_ProjectId]` on the table `developer_projects_details` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[developer_UserId]` on the table `developer_projects_details` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "developer_projects_details" DROP CONSTRAINT "developer_projects_details_developer_ProjectId_fkey";

-- DropForeignKey
ALTER TABLE "developer_projects_details" DROP CONSTRAINT "developer_projects_details_developer_UserId_fkey";

-- AlterTable
ALTER TABLE "developer_projects_details" ADD COLUMN     "developer_Comment" TEXT,
ADD COLUMN     "developer_PrsCreated" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "developer_PrsMerged" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "developer_TaskCompletionPercentag" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "developer_TasksTotal" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE UNIQUE INDEX "developer_projects_details_developer_ProjectId_key" ON "developer_projects_details"("developer_ProjectId");

-- CreateIndex
CREATE UNIQUE INDEX "developer_projects_details_developer_UserId_key" ON "developer_projects_details"("developer_UserId");

-- AddForeignKey
ALTER TABLE "developer_projects_details" ADD CONSTRAINT "developer_projects_details_developer_UserId_fkey" FOREIGN KEY ("developer_UserId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "developer_projects_details" ADD CONSTRAINT "developer_projects_details_developer_ProjectId_fkey" FOREIGN KEY ("developer_ProjectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
