/*
  Warnings:

  - You are about to drop the column `receiverRole` on the `invitation` table. All the data in the column will be lost.
  - Added the required column `userPosition` to the `invitation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userRole` to the `invitation` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `requestDeveloperPosition` on the `join_requests` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `position` on the `project_participants` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "UserPosition" AS ENUM ('FRONTEND_DEVELOPER', 'BACKEND_DEVELOPER', 'FULLSTACK_DEVELOPER', 'MOBILE_DEVELOPER', 'DEVOPS_ENGINEER', 'QA_ENGINEER', 'SECURITY_ENGINEER', 'UI_UX_DESIGNER', 'GRAPHIC_DESIGNER', 'PRODUCT_DESIGNER', 'DATA_ANALYST', 'DATA_SCIENTIST', 'DATA_ENGINEER', 'PROJECT_MANAGER', 'PRODUCT_OWNER', 'SCRUM_MASTER', 'TEAM_LEAD', 'TECH_LEAD', 'MENTOR', 'TECH_MENTOR', 'BUSINESS_ANALYST', 'SYSTEMS_ANALYST', 'TECHNICAL_WRITER', 'CONTENT_MANAGER', 'MARKETING_SPECIALIST', 'SEO_SPECIALIST', 'SUPPORT_ENGINEER', 'CUSTOMER_SUCCESS');

-- AlterTable
ALTER TABLE "invitation" DROP COLUMN "receiverRole",
ADD COLUMN     "userPosition" "UserPosition" NOT NULL,
ADD COLUMN     "userRole" "UserRole" NOT NULL;

-- AlterTable
ALTER TABLE "join_requests" DROP COLUMN "requestDeveloperPosition",
ADD COLUMN     "requestDeveloperPosition" "UserPosition" NOT NULL;

-- AlterTable
ALTER TABLE "project_participants" DROP COLUMN "position",
ADD COLUMN     "position" "UserPosition" NOT NULL;

-- DropEnum
DROP TYPE "ParticipantPosition";
