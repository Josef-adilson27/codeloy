/*
  Warnings:

  - You are about to drop the `join_requests` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "join_requests" DROP CONSTRAINT "join_requests_projectId_fkey";

-- DropForeignKey
ALTER TABLE "join_requests" DROP CONSTRAINT "join_requests_receiverId_fkey";

-- DropForeignKey
ALTER TABLE "join_requests" DROP CONSTRAINT "join_requests_senderId_fkey";

-- DropTable
DROP TABLE "join_requests";

-- CreateTable
CREATE TABLE "join_request" (
    "id" TEXT NOT NULL,
    "projectName" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "message" TEXT,
    "status" "JoinRequestStatus" NOT NULL DEFAULT 'PENDING',
    "senderDeveloperPosition" "UserPosition" NOT NULL,
    "senderId" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,

    CONSTRAINT "join_request_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "join_request_receiverId_idx" ON "join_request"("receiverId");

-- CreateIndex
CREATE INDEX "join_request_senderId_idx" ON "join_request"("senderId");

-- CreateIndex
CREATE INDEX "join_request_projectId_idx" ON "join_request"("projectId");

-- AddForeignKey
ALTER TABLE "join_request" ADD CONSTRAINT "join_request_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_request" ADD CONSTRAINT "join_request_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "join_request" ADD CONSTRAINT "join_request_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
