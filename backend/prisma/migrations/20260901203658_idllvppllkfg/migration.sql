/*
  Warnings:

  - A unique constraint covering the columns `[developer_UserId,developer_ProjectId]` on the table `developer_projects_details` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "developer_projects_details_developer_UserId_developer_Proje_key" ON "developer_projects_details"("developer_UserId", "developer_ProjectId");
