/*
  Warnings:

  - Changed the type of `type` on the `project_messages` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "ProjectMessageType" AS ENUM ('TEXT', 'IMAGE');

-- AlterTable
ALTER TABLE "project_messages" DROP COLUMN "type",
ADD COLUMN     "type" "ProjectMessageType" NOT NULL;

-- DropEnum
DROP TYPE "ProjectMessageStatus";
