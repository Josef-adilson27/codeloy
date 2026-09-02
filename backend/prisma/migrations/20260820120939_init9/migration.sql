/*
  Warnings:

  - Added the required column `authorName` to the `project_messages` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "project_messages" ADD COLUMN     "authorName" TEXT NOT NULL;
