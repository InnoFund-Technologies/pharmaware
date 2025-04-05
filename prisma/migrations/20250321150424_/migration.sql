/*
  Warnings:

  - You are about to drop the column `petientId` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `petientId` on the `Address` table. All the data in the column will be lost.
  - You are about to drop the column `petientId` on the `MedicalRecord` table. All the data in the column will be lost.
  - You are about to drop the column `petientId` on the `NextOfKin` table. All the data in the column will be lost.
  - You are about to drop the column `operator` on the `Prescription` table. All the data in the column will be lost.
  - You are about to drop the `DrugDosage` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[patientId]` on the table `Account` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[patientId]` on the table `MedicalRecord` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[patientId]` on the table `NextOfKin` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `deletedAt` to the `Account` table without a default value. This is not possible if the table is not empty.
  - Added the required column `patientId` to the `Account` table without a default value. This is not possible if the table is not empty.
  - Added the required column `patientId` to the `Address` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bloodPressure` to the `MedicalRecord` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastVisit` to the `MedicalRecord` table without a default value. This is not possible if the table is not empty.
  - Added the required column `patientId` to the `MedicalRecord` table without a default value. This is not possible if the table is not empty.
  - Added the required column `patientId` to the `NextOfKin` table without a default value. This is not possible if the table is not empty.
  - Added the required column `deletedAt` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `expirationDate` to the `Prescription` table without a default value. This is not possible if the table is not empty.
  - Added the required column `instructions` to the `Prescription` table without a default value. This is not possible if the table is not empty.
  - Added the required column `refillsRemaining` to the `Prescription` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Prescription` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Account" DROP CONSTRAINT "Account_petientId_fkey";

-- DropForeignKey
ALTER TABLE "Address" DROP CONSTRAINT "Address_petientId_fkey";

-- DropForeignKey
ALTER TABLE "DrugDosage" DROP CONSTRAINT "DrugDosage_dosageId_fkey";

-- DropForeignKey
ALTER TABLE "MedicalRecord" DROP CONSTRAINT "MedicalRecord_petientId_fkey";

-- DropForeignKey
ALTER TABLE "NextOfKin" DROP CONSTRAINT "NextOfKin_petientId_fkey";

-- DropIndex
DROP INDEX "Account_petientId_key";

-- DropIndex
DROP INDEX "MedicalRecord_petientId_key";

-- DropIndex
DROP INDEX "NextOfKin_petientId_key";

-- AlterTable
ALTER TABLE "Account" DROP COLUMN "petientId",
ADD COLUMN     "deletedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "patientId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Address" DROP COLUMN "petientId",
ADD COLUMN     "patientId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "MedicalRecord" DROP COLUMN "petientId",
ADD COLUMN     "bloodPressure" TEXT NOT NULL,
ADD COLUMN     "lastVisit" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "patientId" INTEGER NOT NULL,
ALTER COLUMN "medicalAidNumber" DROP NOT NULL;

-- AlterTable
ALTER TABLE "NextOfKin" DROP COLUMN "petientId",
ADD COLUMN     "patientId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "deletedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Prescription" DROP COLUMN "operator",
ADD COLUMN     "expirationDate" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "instructions" TEXT NOT NULL,
ADD COLUMN     "refillsRemaining" INTEGER NOT NULL,
ADD COLUMN     "userId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "DrugDosage";

-- CreateIndex
CREATE UNIQUE INDEX "Account_patientId_key" ON "Account"("patientId");

-- CreateIndex
CREATE UNIQUE INDEX "MedicalRecord_patientId_key" ON "MedicalRecord"("patientId");

-- CreateIndex
CREATE UNIQUE INDEX "NextOfKin_patientId_key" ON "NextOfKin"("patientId");

-- AddForeignKey
ALTER TABLE "Address" ADD CONSTRAINT "Address_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NextOfKin" ADD CONSTRAINT "NextOfKin_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MedicalRecord" ADD CONSTRAINT "MedicalRecord_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Prescription" ADD CONSTRAINT "Prescription_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
