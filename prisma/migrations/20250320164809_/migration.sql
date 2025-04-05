/*
  Warnings:

  - Added the required column `drugDosageId` to the `SaleDrug` table without a default value. This is not possible if the table is not empty.
  - Made the column `strengthId` on table `SaleDrug` required. This step will fail if there are existing NULL values in that column.
  - Made the column `formId` on table `SaleDrug` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "DrugDosage" DROP CONSTRAINT "DrugDosage_drugId_fkey";

-- DropForeignKey
ALTER TABLE "SaleDrug" DROP CONSTRAINT "SaleDrug_formId_fkey";

-- DropForeignKey
ALTER TABLE "SaleDrug" DROP CONSTRAINT "SaleDrug_strengthId_fkey";

-- AlterTable
ALTER TABLE "SaleDrug" ADD COLUMN     "drugDosageId" INTEGER NOT NULL,
ALTER COLUMN "strengthId" SET NOT NULL,
ALTER COLUMN "formId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "SaleDrug" ADD CONSTRAINT "SaleDrug_drugDosageId_fkey" FOREIGN KEY ("drugDosageId") REFERENCES "DrugDosage"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaleDrug" ADD CONSTRAINT "SaleDrug_strengthId_fkey" FOREIGN KEY ("strengthId") REFERENCES "DrugStrength"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaleDrug" ADD CONSTRAINT "SaleDrug_formId_fkey" FOREIGN KEY ("formId") REFERENCES "DrugForm"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
