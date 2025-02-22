/*
  Warnings:

  - The primary key for the `Dosage` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Dosage` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `dosageId` on the `DrugDosage` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "DrugDosage" DROP CONSTRAINT "DrugDosage_dosageId_fkey";

-- AlterTable
ALTER TABLE "Dosage" DROP CONSTRAINT "Dosage_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Dosage_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "DrugDosage" DROP COLUMN "dosageId",
ADD COLUMN     "dosageId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "DrugDosage" ADD CONSTRAINT "DrugDosage_dosageId_fkey" FOREIGN KEY ("dosageId") REFERENCES "Dosage"("id") ON DELETE CASCADE ON UPDATE CASCADE;
