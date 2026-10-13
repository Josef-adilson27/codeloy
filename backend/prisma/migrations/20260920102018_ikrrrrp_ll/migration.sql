/*
  Warnings:

  - The primary key for the `developer_projects_details` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `d` on the `developer_projects_details` table. All the data in the column will be lost.
  - The required column `id` was added to the `developer_projects_details` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.

*/
-- AlterTable
ALTER TABLE "developer_projects_details" DROP CONSTRAINT "developer_projects_details_pkey",
DROP COLUMN "d",
ADD COLUMN     "id" TEXT NOT NULL,
ADD CONSTRAINT "developer_projects_details_pkey" PRIMARY KEY ("id");
