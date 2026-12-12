/*
  Warnings:

  - You are about to drop the column `githubUrl` on the `personal_projects` table. All the data in the column will be lost.
  - You are about to drop the column `url` on the `personal_projects` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "personal_projects" DROP COLUMN "githubUrl",
DROP COLUMN "url",
ADD COLUMN     "githubLink" TEXT,
ADD COLUMN     "liveLink" TEXT,
ADD COLUMN     "otherLink" TEXT;
