/*
  Warnings:

  - Added the required column `level` to the `project_participants` table without a default value. This is not possible if the table is not empty.
  - Added the required column `role` to the `project_participants` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "project_participants" ADD COLUMN     "level" "UserLevel" NOT NULL,
ADD COLUMN     "role" "UserRole" NOT NULL;
