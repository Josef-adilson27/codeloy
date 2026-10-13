/*
  Warnings:

  - Added the required column `archivedAt` to the `voting_projects` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "voting_projects" ADD COLUMN     "archivedAt" TIMESTAMP(3) NOT NULL;
