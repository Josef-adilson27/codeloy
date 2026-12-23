-- CreateTable
CREATE TABLE "personal_projects" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "markdownContent" TEXT NOT NULL DEFAULT '',
    "adrContent" TEXT NOT NULL DEFAULT '',
    "techStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "githubUrl" TEXT,
    "liveUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "personal_projects_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "personal_projects_userId_idx" ON "personal_projects"("userId");

-- CreateIndex
CREATE INDEX "personal_projects_createdAt_idx" ON "personal_projects"("createdAt");

-- AddForeignKey
ALTER TABLE "personal_projects" ADD CONSTRAINT "personal_projects_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
