/*
  Warnings:

  - You are about to drop the column `eamlead_UserStatus` on the `teamlead_projects_details` table. All the data in the column will be lost.
  - Added the required column `teamlead_UserStatus` to the `teamlead_projects_details` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "teamlead_projects_details" DROP COLUMN "eamlead_UserStatus",
ADD COLUMN     "teamlead_UserStatus" "ProjectStatus" NOT NULL;
