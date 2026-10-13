-- AlterEnum
ALTER TYPE "ProjectMessageType" ADD VALUE 'FILE';

-- AlterTable
ALTER TABLE "project_messages" ADD COLUMN     "fileMimeType" TEXT,
ADD COLUMN     "fileName" TEXT,
ADD COLUMN     "filePublicId" TEXT,
ADD COLUMN     "fileSize" INTEGER,
ADD COLUMN     "fileUrl" TEXT;
