/*
  Warnings:

  - You are about to drop the column `teamleadCreatorName` on the `invitation` table. All the data in the column will be lost.
  - Added the required column `invitationCreatorTeamleadId` to the `invitation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "invitation" DROP COLUMN "teamleadCreatorName",
ADD COLUMN     "invitationCreatorTeamleadId" TEXT NOT NULL;
