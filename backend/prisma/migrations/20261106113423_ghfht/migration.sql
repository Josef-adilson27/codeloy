-- CreateTable
CREATE TABLE "task_comment_reads" (
    "userId" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,
    "lastReadAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "taskCommentId" TEXT,

    CONSTRAINT "task_comment_reads_pkey" PRIMARY KEY ("userId","taskId")
);

-- CreateIndex
CREATE INDEX "task_comment_reads_taskId_idx" ON "task_comment_reads"("taskId");

-- AddForeignKey
ALTER TABLE "task_comment_reads" ADD CONSTRAINT "task_comment_reads_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_comment_reads" ADD CONSTRAINT "task_comment_reads_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_comment_reads" ADD CONSTRAINT "task_comment_reads_taskCommentId_fkey" FOREIGN KEY ("taskCommentId") REFERENCES "task_comments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
