/*
  Warnings:

  - You are about to drop the column `drugDosageId` on the `SaleDrug` table. All the data in the column will be lost.
  - Added the required column `dosageCode` to the `SaleDrug` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dosageInstruction` to the `SaleDrug` table without a default value. This is not possible if the table is not empty.
  - Added the required column `repeats` to the `SaleDrug` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "SaleDrug" DROP CONSTRAINT "SaleDrug_drugDosageId_fkey";

-- AlterTable
ALTER TABLE "SaleDrug" DROP COLUMN "drugDosageId",
ADD COLUMN     "dosageCode" TEXT NOT NULL,
ADD COLUMN     "dosageInstruction" TEXT NOT NULL,
ADD COLUMN     "repeats" INTEGER NOT NULL;
