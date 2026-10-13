/*
  Warnings:

  - You are about to drop the column `teamleadCreatorId` on the `projects` table. All the data in the column will be lost.
  - Added the required column `developer_UserStatus` to the `developer_projects_details` table without a default value. This is not possible if the table is not empty.
  - Added the required column `teamleadId` to the `projects` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "developer_projects_details" ADD COLUMN     "developer_UserStatus" "Developer_UserStatus" NOT NULL;

-- AlterTable
ALTER TABLE "projects" DROP COLUMN "teamleadCreatorId",
ADD COLUMN     "teamleadId" TEXT NOT NULL;
