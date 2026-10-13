/*
  Warnings:

  - Added the required column `userPosition` to the `join_invitation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "join_invitation" ADD COLUMN     "userPosition" "UserPosition" NOT NULL;
