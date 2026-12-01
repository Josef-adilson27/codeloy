-- AddForeignKey
ALTER TABLE "command_chat_groups" ADD CONSTRAINT "command_chat_groups_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;
