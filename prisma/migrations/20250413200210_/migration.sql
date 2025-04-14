/*
  Warnings:

  - You are about to drop the column `admin_name` on the `cities` table. All the data in the column will be lost.
  - You are about to drop the column `population` on the `cities` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "cities" DROP COLUMN "admin_name",
DROP COLUMN "population",
ADD COLUMN     "adminName" TEXT;
