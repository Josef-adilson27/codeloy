-- AlterTable
ALTER TABLE "articles" ADD COLUMN     "markdownContent" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "idea_projects" ADD COLUMN     "markdownContent" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "markdownContent" TEXT NOT NULL DEFAULT '';
