-- CreateEnum
CREATE TYPE "VideoType" AS ENUM ('MOCK_INTERVIEW', 'TASK_SOLVING', 'TUTORIAL', 'PET_PROJECT', 'MENTOR_SESSION', 'TALK', 'OTHER');

-- CreateTable
CREATE TABLE "user_experiences" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "companyName" TEXT NOT NULL,
    "companyLogo" TEXT,
    "companyUrl" TEXT,
    "position" TEXT NOT NULL,
    "location" TEXT,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3),
    "isCurrent" BOOLEAN NOT NULL DEFAULT false,
    "description" TEXT,
    "techStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_experiences_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_videos" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "youtubeId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "thumbnail" TEXT,
    "duration" INTEGER,
    "viewsCount" INTEGER,
    "videoType" "VideoType" NOT NULL,
    "tags" TEXT[],
    "platformViews" INTEGER NOT NULL DEFAULT 0,
    "platformLikes" INTEGER NOT NULL DEFAULT 0,
    "isVisible" BOOLEAN NOT NULL DEFAULT true,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_videos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "user_experiences_userId_isCurrent_idx" ON "user_experiences"("userId", "isCurrent");

-- CreateIndex
CREATE INDEX "user_experiences_userId_startDate_idx" ON "user_experiences"("userId", "startDate");

-- CreateIndex
CREATE INDEX "user_videos_userId_videoType_idx" ON "user_videos"("userId", "videoType");

-- CreateIndex
CREATE UNIQUE INDEX "user_videos_userId_youtubeId_key" ON "user_videos"("userId", "youtubeId");

-- AddForeignKey
ALTER TABLE "user_experiences" ADD CONSTRAINT "user_experiences_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_videos" ADD CONSTRAINT "user_videos_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
