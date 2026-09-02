/*
  Warnings:

  - You are about to drop the column `receiverName` on the `join_requests` table. All the data in the column will be lost.
  - You are about to drop the column `requestDeveloperId` on the `join_requests` table. All the data in the column will be lost.
  - You are about to drop the column `requestDeveloperLevel` on the `join_requests` table. All the data in the column will be lost.
  - You are about to drop the column `requestDeveloperName` on the `join_requests` table. All the data in the column will be lost.
  - You are about to drop the column `requestDeveloperPosition` on the `join_requests` table. All the data in the column will be lost.
  - You are about to drop the column `senderAvatar` on the `notifications` table. All the data in the column will be lost.
  - You are about to drop the column `senderName` on the `notifications` table. All the data in the column will be lost.
  - You are about to drop the `invitation` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `senderDeveloperPosition` to the `join_requests` table without a default value. This is not possible if the table is not empty.
  - Added the required column `senderId` to the `join_requests` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "invitation" DROP CONSTRAINT "invitation_projectId_fkey";

-- DropForeignKey
ALTER TABLE "invitation" DROP CONSTRAINT "invitation_userId_fkey";

-- DropForeignKey
ALTER TABLE "join_requests" DROP CONSTRAINT "join_requests_receiverId_fkey";

-- DropIndex
DROP INDEX "notifications_receiverId_type_idx";

-- AlterTable
ALTER TABLE "join_requests" DROP COLUMN "receiverName",
DROP COLUMN "requestDeveloperId",
DROP COLUMN "requestDeveloperLevel",
DROP COLUMN "requestDeveloperName",
DROP COLUMN "requestDeveloperPosition",
ADD COLUMN     "senderDeveloperPosition" "UserPosition" NOT NULL,
ADD COLUMN     "senderId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "notifications" DROP COLUMN "senderAvatar",
DROP COLUMN "senderName";

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "invitation";

-- CreateTable
CREATE TABLE "join_invitation" (
    "id" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "projectName" TEXT NOT NULL,
    "userPosition" "UserPosition" NOT NULL,
    "projectId" TEXT NOT NULL,
    "message" TEXT,
    "status" "JoinRequestStatus" NOT NULL DEFAULT 'PENDING',

    CONSTRAINT "join_invitation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "join_invitation_receiverId_idx" ON "join_invitation"("receiverId");

-- CreateIndex
CREATE INDEX "join_invitation_senderId_idx" ON "join_invitation"("senderId");

-- CreateIndex
CREATE INDEX "join_invitation_projectId_idx" ON "join_invitation"("projectId");

-- CreateIndex
CREATE INDEX "join_requests_senderId_idx" ON "join_requests"("senderId");

-- CreateIndex
CREATE INDEX "join_requests_projectId_idx" ON "join_requests"("projectId");

-- CreateIndex
CREATE INDEX "notifications_receiverId_idx" ON "notifications"("receiverId");

-- CreateIndex
CREATE INDEX "notifications_senderId_idx" ON "notifications"("senderId");

-- CreateIndex
CREATE INDEX "notifications_receiverId_createdAt_idx" ON "notifications"("receiverId", "createdAt");

-- AddForeignKey
ALTER TABLE "join_invitation" ADD CONSTRAINT "join_invitation_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_invitation" ADD CONSTRAINT "join_invitation_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_invitation" ADD CONSTRAINT "join_invitation_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_requests" ADD CONSTRAINT "join_requests_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_requests" ADD CONSTRAINT "join_requests_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
