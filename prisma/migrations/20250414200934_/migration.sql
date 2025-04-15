/*
  Warnings:

  - You are about to drop the column `state` on the `Address` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Address" DROP COLUMN "state";

-- AlterTable
ALTER TABLE "MedicalRecord" ADD COLUMN     "lastHeightDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "lastWeightDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
