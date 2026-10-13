/*
  Warnings:

  - Added the required column `developer_UserStatus` to the `developer_projects_details` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mentor_ProjectDescription` to the `mentor_projects_details` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mentor_ProjectName` to the `mentor_projects_details` table without a default value. This is not possible if the table is not empty.
  - Added the required column `eamlead_UserStatus` to the `teamlead_projects_details` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "developer_projects_details" ADD COLUMN     "developer_UserStatus" "ProjectStatus" NOT NULL;

-- AlterTable
ALTER TABLE "mentor_projects_details" ADD COLUMN     "mentor_ProjectDescription" TEXT NOT NULL,
ADD COLUMN     "mentor_ProjectName" TEXT NOT NULL,
ADD COLUMN     "mentor_ProjectStatus" TEXT NOT NULL DEFAULT 'ACTIVE';

-- AlterTable
ALTER TABLE "teamlead_projects_details" ADD COLUMN     "eamlead_UserStatus" "ProjectStatus" NOT NULL;
