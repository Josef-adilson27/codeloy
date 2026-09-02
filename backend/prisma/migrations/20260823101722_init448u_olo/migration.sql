/*
  Warnings:

  - You are about to drop the column `age` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `completedProjectsCount` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `education` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `experience` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `github` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `isBusy` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `joinedAt` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `languages` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `level` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `location` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `myWebSite` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `rating` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `reviewsCount` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `specialization` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `techStack` on the `users` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "BountyStatus" AS ENUM ('OPEN', 'PICKED', 'CLOSED');

-- AlterTable
ALTER TABLE "users" DROP COLUMN "age",
DROP COLUMN "completedProjectsCount",
DROP COLUMN "education",
DROP COLUMN "experience",
DROP COLUMN "github",
DROP COLUMN "isBusy",
DROP COLUMN "joinedAt",
DROP COLUMN "languages",
DROP COLUMN "level",
DROP COLUMN "location",
DROP COLUMN "myWebSite",
DROP COLUMN "rating",
DROP COLUMN "reviewsCount",
DROP COLUMN "specialization",
DROP COLUMN "techStack";

-- CreateTable
CREATE TABLE "project_bounties" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "techStack" TEXT[],
    "votes" INTEGER NOT NULL DEFAULT 0,
    "status" "BountyStatus" NOT NULL DEFAULT 'OPEN',
    "authorId" TEXT NOT NULL,
    "pickedProjectId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_bounties_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bounty_votes" (
    "id" TEXT NOT NULL,
    "bountyId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "bounty_votes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "project_bounties_status_idx" ON "project_bounties"("status");

-- CreateIndex
CREATE INDEX "project_bounties_votes_idx" ON "project_bounties"("votes");

-- CreateIndex
CREATE UNIQUE INDEX "bounty_votes_bountyId_userId_key" ON "bounty_votes"("bountyId", "userId");

-- AddForeignKey
ALTER TABLE "project_bounties" ADD CONSTRAINT "project_bounties_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bounty_votes" ADD CONSTRAINT "bounty_votes_bountyId_fkey" FOREIGN KEY ("bountyId") REFERENCES "project_bounties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bounty_votes" ADD CONSTRAINT "bounty_votes_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
