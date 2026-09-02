/*
  Warnings:

  - The `status` column on the `project_bounties` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "VoteStatus" AS ENUM ('OPEN', 'PICKED', 'CLOSED');

-- AlterTable
ALTER TABLE "project_bounties" DROP COLUMN "status",
ADD COLUMN     "status" "VoteStatus" NOT NULL DEFAULT 'OPEN';

-- DropEnum
DROP TYPE "BountyStatus";

-- CreateIndex
CREATE INDEX "project_bounties_status_idx" ON "project_bounties"("status");
