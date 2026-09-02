/*
  Warnings:

  - Changed the type of `receiverRole` on the `invitation` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `receiverLevel` on the `invitation` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "invitation" DROP COLUMN "receiverRole",
ADD COLUMN     "receiverRole" "UserRole" NOT NULL,
DROP COLUMN "receiverLevel",
ADD COLUMN     "receiverLevel" "UserLevel" NOT NULL;
