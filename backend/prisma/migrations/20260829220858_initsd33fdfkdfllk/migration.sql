/*
  Warnings:

  - You are about to drop the column `invitationCreatorTeamleadAvatar` on the `invitation` table. All the data in the column will be lost.
  - You are about to drop the column `invitationCreatorTeamleadId` on the `invitation` table. All the data in the column will be lost.
  - You are about to drop the column `invitationCreatorTeamleadName` on the `invitation` table. All the data in the column will be lost.
  - You are about to drop the column `isRead` on the `notifications` table. All the data in the column will be lost.
  - Added the required column `senderName` to the `notifications` table without a default value. This is not possible if the table is not empty.
  - Made the column `senderId` on table `notifications` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "invitation" DROP COLUMN "invitationCreatorTeamleadAvatar",
DROP COLUMN "invitationCreatorTeamleadId",
DROP COLUMN "invitationCreatorTeamleadName";

-- AlterTable
ALTER TABLE "notifications" DROP COLUMN "isRead",
ADD COLUMN     "senderAvatar" TEXT,
ADD COLUMN     "senderName" TEXT NOT NULL,
ALTER COLUMN "senderId" SET NOT NULL;
