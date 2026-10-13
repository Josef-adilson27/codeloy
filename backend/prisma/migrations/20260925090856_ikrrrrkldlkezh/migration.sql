-- AlterTable
ALTER TABLE "project_messages" ADD COLUMN     "replyToId" TEXT;

-- AddForeignKey
ALTER TABLE "project_messages" ADD CONSTRAINT "project_messages_replyToId_fkey" FOREIGN KEY ("replyToId") REFERENCES "project_messages"("id") ON DELETE SET NULL ON UPDATE CASCADE;
