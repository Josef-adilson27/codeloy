/*
  Warnings:

  - You are about to drop the column `developer_UserStatus` on the `developer_projects_details` table. All the data in the column will be lost.
  - The `developer_ProjectStatus` column on the `developer_projects_details` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `teamlead_UserStatus` on the `teamlead_projects_details` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "developer_projects_details" DROP COLUMN "developer_UserStatus",
DROP COLUMN "developer_ProjectStatus",
ADD COLUMN     "developer_ProjectStatus" "ProjectStatus" NOT NULL DEFAULT 'ACTIVE';

-- AlterTable
ALTER TABLE "teamlead_projects_details" DROP COLUMN "teamlead_UserStatus",
ADD COLUMN     "teamlead_ProjectStatus" "ProjectStatus" NOT NULL DEFAULT 'ACTIVE';
