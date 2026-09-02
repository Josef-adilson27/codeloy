/*
  Warnings:

  - You are about to drop the column `receiverId` on the `invitation` table. All the data in the column will be lost.
  - You are about to drop the column `receiverLevel` on the `invitation` table. All the data in the column will be lost.
  - You are about to drop the column `receiverName` on the `invitation` table. All the data in the column will be lost.
  - Added the required column `userId` to the `invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userLevel` to the `invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userName` to the `invitation` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "invitation" DROP CONSTRAINT "invitation_receiverId_fkey";

-- DropIndex
DROP INDEX "invitation_receiverId_idx";

-- AlterTable
ALTER TABLE "invitation" DROP COLUMN "receiverId",
DROP COLUMN "receiverLevel",
DROP COLUMN "receiverName",
ADD COLUMN     "userId" TEXT NOT NULL,
ADD COLUMN     "userLevel" "UserLevel" NOT NULL,
ADD COLUMN     "userName" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "invitation_userId_idx" ON "invitation"("userId");

-- AddForeignKey
ALTER TABLE "invitation" ADD CONSTRAINT "invitation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
