-- CreateEnum
CREATE TYPE "TaskDifficulty" AS ENUM ('EASY', 'MEDIUM', 'HIGH', 'EXPERT');

-- AlterTable
ALTER TABLE "tasks" ADD COLUMN     "difficulty" "TaskDifficulty" NOT NULL DEFAULT 'MEDIUM';

-- CreateIndex
CREATE INDEX "tasks_difficulty_idx" ON "tasks"("difficulty");
