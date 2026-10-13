/*
  Warnings:

  - You are about to drop the column `content` on the `project_messages` table. All the data in the column will be lost.
  - You are about to drop the column `imageHeight` on the `project_messages` table. All the data in the column will be lost.
  - You are about to drop the column `imageWidth` on the `project_messages` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `project_messages` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "project_messages" DROP COLUMN "content",
DROP COLUMN "imageHeight",
DROP COLUMN "imageWidth",
DROP COLUMN "type",
ADD COLUMN     "text" TEXT;

-- DropEnum
DROP TYPE "MessageType";
