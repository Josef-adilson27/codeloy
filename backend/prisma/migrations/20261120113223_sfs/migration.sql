-- CreateTable
CREATE TABLE "idea_projects" (
    "id" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "githubUrl" TEXT,
    "liveUrl" TEXT,
    "category" TEXT,
    "techStack" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "imageUrl" TEXT,
    "averageRating" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "ratingsCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "idea_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "idea_project_ratings" (
    "id" TEXT NOT NULL,
    "ideaId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "value" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "idea_project_ratings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "idea_project_comments" (
    "id" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "ideaId" TEXT NOT NULL,
    "parentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "idea_project_comments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idea_projects_authorId_idx" ON "idea_projects"("authorId");

-- CreateIndex
CREATE INDEX "idea_projects_category_idx" ON "idea_projects"("category");

-- CreateIndex
CREATE INDEX "idea_projects_averageRating_idx" ON "idea_projects"("averageRating");

-- CreateIndex
CREATE INDEX "idea_projects_createdAt_idx" ON "idea_projects"("createdAt");

-- CreateIndex
CREATE INDEX "idea_project_ratings_ideaId_idx" ON "idea_project_ratings"("ideaId");

-- CreateIndex
CREATE UNIQUE INDEX "idea_project_ratings_ideaId_userId_key" ON "idea_project_ratings"("ideaId", "userId");

-- CreateIndex
CREATE INDEX "idea_project_comments_ideaId_idx" ON "idea_project_comments"("ideaId");

-- AddForeignKey
ALTER TABLE "idea_projects" ADD CONSTRAINT "idea_projects_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "idea_project_ratings" ADD CONSTRAINT "idea_project_ratings_ideaId_fkey" FOREIGN KEY ("ideaId") REFERENCES "idea_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "idea_project_ratings" ADD CONSTRAINT "idea_project_ratings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "idea_project_comments" ADD CONSTRAINT "idea_project_comments_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "idea_project_comments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "idea_project_comments" ADD CONSTRAINT "idea_project_comments_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "idea_project_comments" ADD CONSTRAINT "idea_project_comments_ideaId_fkey" FOREIGN KEY ("ideaId") REFERENCES "idea_projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
