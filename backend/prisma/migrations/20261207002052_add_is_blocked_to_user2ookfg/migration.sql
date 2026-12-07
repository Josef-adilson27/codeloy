/*
  Warnings:

  - You are about to drop the column `summary` on the `articles` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "articles" DROP COLUMN "summary",
ADD COLUMN     "description" TEXT;
