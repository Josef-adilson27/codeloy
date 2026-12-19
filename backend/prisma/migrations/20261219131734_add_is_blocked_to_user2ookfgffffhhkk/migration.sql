-- CreateEnum
CREATE TYPE "RetrospectiveCategory" AS ENUM ('WENT_WELL', 'WILL_BE_GOOD', 'NEXT_STEPS');

-- CreateTable
CREATE TABLE "taskboard_retro_items" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "weekStart" TEXT NOT NULL,
    "category" "RetrospectiveCategory" NOT NULL,
    "content" TEXT NOT NULL,
    "isResolved" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "taskboard_retro_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "taskboard_retro_items_projectId_weekStart_idx" ON "taskboard_retro_items"("projectId", "weekStart");

-- CreateIndex
CREATE INDEX "taskboard_retro_items_projectId_category_idx" ON "taskboard_retro_items"("projectId", "category");

-- CreateIndex
CREATE INDEX "taskboard_retro_items_authorId_idx" ON "taskboard_retro_items"("authorId");

-- AddForeignKey
ALTER TABLE "taskboard_retro_items" ADD CONSTRAINT "taskboard_retro_items_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "taskboard_retro_items" ADD CONSTRAINT "taskboard_retro_items_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
