/*
  Warnings:

  - You are about to drop the column `userPosition` on the `join_invitation` table. All the data in the column will be lost.
  - You are about to drop the column `votes` on the `voting_projects` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "voting_projects_votes_idx";

-- AlterTable
ALTER TABLE "join_invitation" DROP COLUMN "userPosition";

-- AlterTable
ALTER TABLE "voting_projects" DROP COLUMN "votes";
