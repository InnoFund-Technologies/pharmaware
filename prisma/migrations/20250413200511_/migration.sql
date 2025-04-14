/*
  Warnings:

  - You are about to drop the column `adminName` on the `cities` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "cities" DROP COLUMN "adminName",
ADD COLUMN     "admin_name" TEXT;
