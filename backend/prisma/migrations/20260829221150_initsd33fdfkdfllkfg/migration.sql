/*
  Warnings:

  - You are about to drop the column `userName` on the `invitation` table. All the data in the column will be lost.
  - Added the required column `teamleadCreatorName` to the `invitation` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "invitation" DROP COLUMN "userName",
ADD COLUMN     "teamleadCreatorName" TEXT NOT NULL;
