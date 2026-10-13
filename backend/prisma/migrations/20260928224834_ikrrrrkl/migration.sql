-- AlterTable
ALTER TABLE "task_comments" ADD COLUMN     "parentId" TEXT;

-- AddForeignKey
ALTER TABLE "task_comments" ADD CONSTRAINT "task_comments_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "task_comments"("id") ON DELETE CASCADE ON UPDATE CASCADE;
