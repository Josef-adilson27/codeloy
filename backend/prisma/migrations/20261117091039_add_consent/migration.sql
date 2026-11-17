-- AlterTable
ALTER TABLE "users" ADD COLUMN     "consentAt" TIMESTAMP(3),
ADD COLUMN     "consentToProcessing" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "consentVersion" TEXT;
