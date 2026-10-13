/*
  Warnings:

  - The values [CLOSED] on the enum `VoteStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "VoteStatus_new" AS ENUM ('OPEN_FOR_TEAMLEAD', 'PICKED_BY_TEAMLEAD', 'LAUNCHED', 'ARCHIVED');
ALTER TABLE "public"."voting_projects" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "voting_projects" ALTER COLUMN "status" TYPE "VoteStatus_new" USING ("status"::text::"VoteStatus_new");
ALTER TYPE "VoteStatus" RENAME TO "VoteStatus_old";
ALTER TYPE "VoteStatus_new" RENAME TO "VoteStatus";
DROP TYPE "public"."VoteStatus_old";
ALTER TABLE "voting_projects" ALTER COLUMN "status" SET DEFAULT 'OPEN_FOR_TEAMLEAD';
COMMIT;
