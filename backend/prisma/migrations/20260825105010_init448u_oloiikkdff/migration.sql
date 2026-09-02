/*
  Warnings:

  - You are about to drop the column `isAvatar` on the `photos` table. All the data in the column will be lost.
  - You are about to drop the column `projectId` on the `photos` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "photos_projectId_idx";

-- AlterTable
ALTER TABLE "photos" DROP COLUMN "isAvatar",
DROP COLUMN "projectId";
