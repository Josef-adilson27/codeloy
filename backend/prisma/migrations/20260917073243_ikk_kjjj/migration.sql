/*
  Warnings:

  - Added the required column `votes` to the `voting_projects` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "voting_projects" ADD COLUMN     "votes" INTEGER NOT NULL;
