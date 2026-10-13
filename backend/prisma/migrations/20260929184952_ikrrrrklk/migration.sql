/*
  Warnings:

  - Changed the type of `area` on the `tasks` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "tasks" DROP COLUMN "area",
ADD COLUMN     "area" TEXT NOT NULL;

-- DropEnum
DROP TYPE "TaskArea";

-- CreateIndex
CREATE INDEX "tasks_area_idx" ON "tasks"("area");
