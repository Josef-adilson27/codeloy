/*
  Warnings:

  - You are about to drop the column `isBlocked` on the `users` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('ACTIVE', 'BLOCKED', 'INACTIVE');

-- AlterTable
ALTER TABLE "users" DROP COLUMN "isBlocked",
ADD COLUMN     "status" "UserStatus" NOT NULL DEFAULT 'ACTIVE';
