/*
  Warnings:

  - You are about to drop the column `avatar` on the `project_participants` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `project_participants` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "project_participants" DROP COLUMN "avatar",
DROP COLUMN "name";
