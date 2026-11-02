/*
  Warnings:

  - You are about to drop the column `isFeatured` on the `user_videos` table. All the data in the column will be lost.
  - You are about to drop the column `order` on the `user_videos` table. All the data in the column will be lost.
  - You are about to drop the column `platformLikes` on the `user_videos` table. All the data in the column will be lost.
  - You are about to drop the column `platformViews` on the `user_videos` table. All the data in the column will be lost.
  - The `videoType` column on the `user_videos` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Made the column `description` on table `user_videos` required. This step will fail if there are existing NULL values in that column.
  - Made the column `thumbnail` on table `user_videos` required. This step will fail if there are existing NULL values in that column.
  - Made the column `duration` on table `user_videos` required. This step will fail if there are existing NULL values in that column.
  - Made the column `viewsCount` on table `user_videos` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "UserVideoType" AS ENUM ('MOCK_INTERVIEW', 'TASK_SOLVING', 'TUTORIAL', 'PET_PROJECT', 'MENTOR_SESSION', 'TALK', 'OTHER');

-- DropIndex
DROP INDEX "user_videos_userId_videoType_idx";

-- AlterTable
ALTER TABLE "user_videos" DROP COLUMN "isFeatured",
DROP COLUMN "order",
DROP COLUMN "platformLikes",
DROP COLUMN "platformViews",
ADD COLUMN     "commentsCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "likesCount" INTEGER NOT NULL DEFAULT 0,
ALTER COLUMN "description" SET NOT NULL,
ALTER COLUMN "description" SET DEFAULT '',
ALTER COLUMN "thumbnail" SET NOT NULL,
ALTER COLUMN "duration" SET NOT NULL,
ALTER COLUMN "duration" SET DEFAULT 0,
ALTER COLUMN "viewsCount" SET NOT NULL,
ALTER COLUMN "viewsCount" SET DEFAULT 0,
DROP COLUMN "videoType",
ADD COLUMN     "videoType" "UserVideoType" NOT NULL DEFAULT 'OTHER',
ALTER COLUMN "tags" SET DEFAULT ARRAY[]::TEXT[];

-- DropEnum
DROP TYPE "VideoType";

-- CreateIndex
CREATE INDEX "user_videos_userId_createdAt_idx" ON "user_videos"("userId", "createdAt");
