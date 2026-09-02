/*
  Warnings:

  - You are about to drop the column `authorName` on the `project_messages` table. All the data in the column will be lost.
  - Added the required column `avatar` to the `project_participants` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `project_participants` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "project_messages" DROP CONSTRAINT "project_messages_authorId_fkey";

-- AlterTable
ALTER TABLE "project_messages" DROP COLUMN "authorName";

-- AlterTable
ALTER TABLE "project_participants" ADD COLUMN     "avatar" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "project_messages" ADD CONSTRAINT "project_messages_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
