/*
  Warnings:

  - You are about to drop the column `caption` on the `photos` table. All the data in the column will be lost.
  - You are about to drop the column `thumbnailUrl` on the `photos` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "photos" DROP COLUMN "caption",
DROP COLUMN "thumbnailUrl",
ADD COLUMN     "discription" TEXT,
ADD COLUMN     "isLikedByMe" BOOLEAN NOT NULL DEFAULT false;
