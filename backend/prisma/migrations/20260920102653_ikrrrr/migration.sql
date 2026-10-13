/*
  Warnings:

  - Made the column `projectId` on table `join_request` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "join_request" DROP CONSTRAINT "join_request_projectId_fkey";

-- AlterTable
ALTER TABLE "join_request" ALTER COLUMN "projectId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "join_request" ADD CONSTRAINT "join_request_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
