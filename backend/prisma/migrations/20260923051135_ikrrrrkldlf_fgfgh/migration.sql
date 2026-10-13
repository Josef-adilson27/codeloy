/*
  Warnings:

  - Added the required column `type` to the `project_messages` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ProjectMessageStatus" AS ENUM ('TEXT', 'IMAGE');

-- AlterTable
ALTER TABLE "project_messages" ADD COLUMN     "type" "ProjectMessageStatus" NOT NULL;
