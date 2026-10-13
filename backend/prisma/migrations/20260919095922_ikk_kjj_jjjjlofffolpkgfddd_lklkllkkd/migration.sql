/*
  Warnings:

  - The `developer_ProjectStatus` column on the `developer_projects_details` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `mentor_ProjectStatus` column on the `mentor_projects_details` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `teamlead_ProjectStatus` column on the `teamlead_projects_details` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "ProjectDetailstStatus" AS ENUM ('ACTIVE', 'COMPLETED', 'PAUSED', 'LEFT');

-- AlterTable
ALTER TABLE "developer_projects_details" DROP COLUMN "developer_ProjectStatus",
ADD COLUMN     "developer_ProjectStatus" "ProjectDetailstStatus" NOT NULL DEFAULT 'ACTIVE';

-- AlterTable
ALTER TABLE "mentor_projects_details" DROP COLUMN "mentor_ProjectStatus",
ADD COLUMN     "mentor_ProjectStatus" "ProjectDetailstStatus" NOT NULL DEFAULT 'ACTIVE';

-- AlterTable
ALTER TABLE "teamlead_projects_details" DROP COLUMN "teamlead_ProjectStatus",
ADD COLUMN     "teamlead_ProjectStatus" "ProjectDetailstStatus" NOT NULL DEFAULT 'ACTIVE';
