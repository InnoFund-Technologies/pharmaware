/*
  Warnings:

  - The values [OTHER] on the enum `Gender` will be removed. If these variants are still used in the database, this will fail.
  - The values [PROCESSING,CANCELLED] on the enum `SaleStatus` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `createdAt` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Account` table. All the data in the column will be lost.
  - You are about to drop the column `country` on the `Address` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Address` table. All the data in the column will be lost.
  - You are about to drop the column `isPrimary` on the `Address` table. All the data in the column will be lost.
  - You are about to drop the column `postalCode` on the `Address` table. All the data in the column will be lost.
  - You are about to drop the column `street` on the `Address` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Address` table. All the data in the column will be lost.
  - You are about to drop the column `activeIngredient` on the `Drug` table. All the data in the column will be lost.
  - You are about to drop the column `atcCode` on the `Drug` table. All the data in the column will be lost.
  - You are about to drop the column `dosageForm` on the `Drug` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `Drug` table. All the data in the column will be lost.
  - You are about to drop the column `schedule` on the `Drug` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `DrugForm` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `DrugForm` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `DrugForm` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `DrugStrength` table. All the data in the column will be lost.
  - You are about to drop the column `contact` on the `Manufacturer` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Manufacturer` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `Manufacturer` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `Manufacturer` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Manufacturer` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Manufacturer` table. All the data in the column will be lost.
  - You are about to drop the column `allergies` on the `MedicalRecord` table. All the data in the column will be lost.
  - You are about to drop the column `bloodType` on the `MedicalRecord` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `MedicalRecord` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `MedicalRecord` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `NextOfKin` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `NextOfKin` table. All the data in the column will be lost.
  - You are about to drop the column `relationship` on the `NextOfKin` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `NextOfKin` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Permission` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Permission` table. All the data in the column will be lost.
  - You are about to drop the column `contactNumber` on the `Physician` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Physician` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `Physician` table. All the data in the column will be lost.
  - You are about to drop the column `licenseNumber` on the `Physician` table. All the data in the column will be lost.
  - You are about to drop the column `specialty` on the `Physician` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Physician` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Prescription` table. All the data in the column will be lost.
  - You are about to drop the column `physicianId` on the `Prescription` table. All the data in the column will be lost.
  - You are about to drop the column `prescriptionNumber` on the `Prescription` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Prescription` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Role` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Role` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Sale` table. All the data in the column will be lost.
  - You are about to drop the column `discount` on the `Sale` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `Sale` table. All the data in the column will be lost.
  - You are about to drop the column `patientId` on the `Sale` table. All the data in the column will be lost.
  - You are about to drop the column `saleNumber` on the `Sale` table. All the data in the column will be lost.
  - You are about to drop the column `subtotal` on the `Sale` table. All the data in the column will be lost.
  - You are about to drop the column `tax` on the `Sale` table. All the data in the column will be lost.
  - You are about to drop the column `total` on the `Sale` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Sale` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `Sale` table. All the data in the column will be lost.
  - You are about to drop the column `symbol` on the `Unit` table. All the data in the column will be lost.
  - You are about to drop the column `isActive` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `InventoryAdjustment` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `OTCProductInfo` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PrescriptionItem` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Product` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ProductCategory` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ProductInventory` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ProductPrice` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PurchaseOrder` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PurchaseOrderItem` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SaleItem` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `StockMovement` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Supplier` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Transaction` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_ManufacturerToProduct` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[registrationNo]` on the table `Drug` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name,patientId]` on the table `NextOfKin` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `house` to the `Address` table without a default value. This is not possible if the table is not empty.
  - Made the column `patientId` on table `Address` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `categoryId` to the `Drug` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dateRegistered` to the `Drug` table without a default value. This is not possible if the table is not empty.
  - Added the required column `expiryDate` to the `Drug` table without a default value. This is not possible if the table is not empty.
  - Added the required column `genericName` to the `Drug` table without a default value. This is not possible if the table is not empty.
  - Added the required column `registrationNo` to the `Drug` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tradeName` to the `Drug` table without a default value. This is not possible if the table is not empty.
  - Made the column `weight` on table `MedicalRecord` required. This step will fail if there are existing NULL values in that column.
  - Made the column `height` on table `MedicalRecord` required. This step will fail if there are existing NULL values in that column.
  - Made the column `bloodPressure` on table `MedicalRecord` required. This step will fail if there are existing NULL values in that column.
  - Made the column `lastVisit` on table `MedicalRecord` required. This step will fail if there are existing NULL values in that column.
  - Made the column `prefix` on table `Patient` required. This step will fail if there are existing NULL values in that column.
  - Made the column `primaryLanguage` on table `Patient` required. This step will fail if there are existing NULL values in that column.
  - Made the column `religion` on table `Patient` required. This step will fail if there are existing NULL values in that column.
  - Made the column `healthTelephone` on table `Patient` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `refillsRemaining` to the `Prescription` table without a default value. This is not possible if the table is not empty.
  - Added the required column `repeats` to the `Prescription` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rx` to the `Prescription` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tender` to the `Prescription` table without a default value. This is not possible if the table is not empty.
  - Made the column `instructions` on table `Prescription` required. This step will fail if there are existing NULL values in that column.
  - Changed the type of `status` on the `Prescription` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `customerId` to the `Sale` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalAmount` to the `Sale` table without a default value. This is not possible if the table is not empty.
  - Made the column `paymentMethod` on table `Sale` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Gender_new" AS ENUM ('MALE', 'FEMALE');
ALTER TABLE "Patient" ALTER COLUMN "gender" TYPE "Gender_new" USING ("gender"::text::"Gender_new");
ALTER TYPE "Gender" RENAME TO "Gender_old";
ALTER TYPE "Gender_new" RENAME TO "Gender";
DROP TYPE "Gender_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "SaleStatus_new" AS ENUM ('PENDING', 'REFUNDED', 'COMPLETED');
ALTER TABLE "Sale" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Sale" ALTER COLUMN "status" TYPE "SaleStatus_new" USING ("status"::text::"SaleStatus_new");
ALTER TYPE "SaleStatus" RENAME TO "SaleStatus_old";
ALTER TYPE "SaleStatus_new" RENAME TO "SaleStatus";
DROP TYPE "SaleStatus_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "Account" DROP CONSTRAINT "Account_patientId_fkey";

-- DropForeignKey
ALTER TABLE "Address" DROP CONSTRAINT "Address_patientId_fkey";

-- DropForeignKey
ALTER TABLE "Drug" DROP CONSTRAINT "Drug_productId_fkey";

-- DropForeignKey
ALTER TABLE "DrugForm" DROP CONSTRAINT "DrugForm_productId_fkey";

-- DropForeignKey
ALTER TABLE "DrugStrength" DROP CONSTRAINT "DrugStrength_drugId_fkey";

-- DropForeignKey
ALTER TABLE "DrugStrength" DROP CONSTRAINT "DrugStrength_productId_fkey";

-- DropForeignKey
ALTER TABLE "InventoryAdjustment" DROP CONSTRAINT "InventoryAdjustment_inventoryId_fkey";

-- DropForeignKey
ALTER TABLE "MedicalRecord" DROP CONSTRAINT "MedicalRecord_patientId_fkey";

-- DropForeignKey
ALTER TABLE "MedicalRecord" DROP CONSTRAINT "MedicalRecord_physicianId_fkey";

-- DropForeignKey
ALTER TABLE "NextOfKin" DROP CONSTRAINT "NextOfKin_patientId_fkey";

-- DropForeignKey
ALTER TABLE "OTCProductInfo" DROP CONSTRAINT "OTCProductInfo_productId_fkey";

-- DropForeignKey
ALTER TABLE "PasswordReset" DROP CONSTRAINT "PasswordReset_userId_fkey";

-- DropForeignKey
ALTER TABLE "Prescription" DROP CONSTRAINT "Prescription_patientId_fkey";

-- DropForeignKey
ALTER TABLE "Prescription" DROP CONSTRAINT "Prescription_physicianId_fkey";

-- DropForeignKey
ALTER TABLE "PrescriptionItem" DROP CONSTRAINT "PrescriptionItem_prescriptionId_fkey";

-- DropForeignKey
ALTER TABLE "PrescriptionItem" DROP CONSTRAINT "PrescriptionItem_productId_fkey";

-- DropForeignKey
ALTER TABLE "Product" DROP CONSTRAINT "Product_categoryId_fkey";

-- DropForeignKey
ALTER TABLE "ProductInventory" DROP CONSTRAINT "ProductInventory_productId_fkey";

-- DropForeignKey
ALTER TABLE "ProductInventory" DROP CONSTRAINT "ProductInventory_supplierId_fkey";

-- DropForeignKey
ALTER TABLE "ProductPrice" DROP CONSTRAINT "ProductPrice_formId_fkey";

-- DropForeignKey
ALTER TABLE "ProductPrice" DROP CONSTRAINT "ProductPrice_manufacturerId_fkey";

-- DropForeignKey
ALTER TABLE "ProductPrice" DROP CONSTRAINT "ProductPrice_productId_fkey";

-- DropForeignKey
ALTER TABLE "ProductPrice" DROP CONSTRAINT "ProductPrice_strengthId_fkey";

-- DropForeignKey
ALTER TABLE "PurchaseOrder" DROP CONSTRAINT "PurchaseOrder_supplierId_fkey";

-- DropForeignKey
ALTER TABLE "PurchaseOrderItem" DROP CONSTRAINT "PurchaseOrderItem_productId_fkey";

-- DropForeignKey
ALTER TABLE "PurchaseOrderItem" DROP CONSTRAINT "PurchaseOrderItem_purchaseOrderId_fkey";

-- DropForeignKey
ALTER TABLE "Sale" DROP CONSTRAINT "Sale_patientId_fkey";

-- DropForeignKey
ALTER TABLE "Sale" DROP CONSTRAINT "Sale_prescriptionId_fkey";

-- DropForeignKey
ALTER TABLE "Sale" DROP CONSTRAINT "Sale_userId_fkey";

-- DropForeignKey
ALTER TABLE "SaleItem" DROP CONSTRAINT "SaleItem_formId_fkey";

-- DropForeignKey
ALTER TABLE "SaleItem" DROP CONSTRAINT "SaleItem_productId_fkey";

-- DropForeignKey
ALTER TABLE "SaleItem" DROP CONSTRAINT "SaleItem_saleId_fkey";

-- DropForeignKey
ALTER TABLE "SaleItem" DROP CONSTRAINT "SaleItem_strengthId_fkey";

-- DropForeignKey
ALTER TABLE "StockMovement" DROP CONSTRAINT "StockMovement_inventoryId_fkey";

-- DropForeignKey
ALTER TABLE "StockMovement" DROP CONSTRAINT "StockMovement_productId_fkey";

-- DropForeignKey
ALTER TABLE "Transaction" DROP CONSTRAINT "Transaction_accountId_fkey";

-- DropForeignKey
ALTER TABLE "_ManufacturerToProduct" DROP CONSTRAINT "_ManufacturerToProduct_A_fkey";

-- DropForeignKey
ALTER TABLE "_ManufacturerToProduct" DROP CONSTRAINT "_ManufacturerToProduct_B_fkey";

-- DropIndex
DROP INDEX "Drug_productId_key";

-- DropIndex
DROP INDEX "PasswordReset_token_key";

-- DropIndex
DROP INDEX "Prescription_prescriptionNumber_key";

-- DropIndex
DROP INDEX "Sale_saleNumber_key";

-- DropIndex
DROP INDEX "Unit_symbol_key";

-- AlterTable
ALTER TABLE "Account" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ALTER COLUMN "balance" DROP DEFAULT,
ALTER COLUMN "status" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Address" DROP COLUMN "country",
DROP COLUMN "createdAt",
DROP COLUMN "isPrimary",
DROP COLUMN "postalCode",
DROP COLUMN "street",
DROP COLUMN "updatedAt",
ADD COLUMN     "house" TEXT NOT NULL,
ALTER COLUMN "patientId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Drug" DROP COLUMN "activeIngredient",
DROP COLUMN "atcCode",
DROP COLUMN "dosageForm",
DROP COLUMN "productId",
DROP COLUMN "schedule",
ADD COLUMN     "applicantName" TEXT,
ADD COLUMN     "categoryId" INTEGER NOT NULL,
ADD COLUMN     "dateRegistered" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "expiryDate" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "genericName" TEXT NOT NULL,
ADD COLUMN     "hasPrePacks" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "negativeDispense" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "principalName" TEXT,
ADD COLUMN     "qrCode" TEXT,
ADD COLUMN     "quantity" DECIMAL(65,30) NOT NULL DEFAULT 0,
ADD COLUMN     "registrationNo" TEXT NOT NULL,
ADD COLUMN     "tradeName" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "DrugForm" DROP COLUMN "createdAt",
DROP COLUMN "productId",
DROP COLUMN "updatedAt",
ADD COLUMN     "drugId" INTEGER;

-- AlterTable
ALTER TABLE "DrugStrength" DROP COLUMN "productId";

-- AlterTable
ALTER TABLE "Manufacturer" DROP COLUMN "contact",
DROP COLUMN "createdAt",
DROP COLUMN "description",
DROP COLUMN "email",
DROP COLUMN "phone",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "MedicalRecord" DROP COLUMN "allergies",
DROP COLUMN "bloodType",
DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ALTER COLUMN "weight" SET NOT NULL,
ALTER COLUMN "height" SET NOT NULL,
ALTER COLUMN "bloodPressure" SET NOT NULL,
ALTER COLUMN "lastVisit" SET NOT NULL;

-- AlterTable
ALTER TABLE "NextOfKin" DROP COLUMN "createdAt",
DROP COLUMN "email",
DROP COLUMN "relationship",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "Patient" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ALTER COLUMN "prefix" SET NOT NULL,
ALTER COLUMN "primaryLanguage" SET NOT NULL,
ALTER COLUMN "religion" SET NOT NULL,
ALTER COLUMN "healthTelephone" SET NOT NULL;

-- AlterTable
ALTER TABLE "Permission" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "Physician" DROP COLUMN "contactNumber",
DROP COLUMN "createdAt",
DROP COLUMN "email",
DROP COLUMN "licenseNumber",
DROP COLUMN "specialty",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "Prescription" DROP COLUMN "createdAt",
DROP COLUMN "physicianId",
DROP COLUMN "prescriptionNumber",
DROP COLUMN "updatedAt",
ADD COLUMN     "prescribedBy" INTEGER,
ADD COLUMN     "refillsRemaining" INTEGER NOT NULL,
ADD COLUMN     "repeats" INTEGER NOT NULL,
ADD COLUMN     "rx" INTEGER NOT NULL,
ADD COLUMN     "tender" TEXT NOT NULL,
ALTER COLUMN "date" DROP DEFAULT,
ALTER COLUMN "instructions" SET NOT NULL,
DROP COLUMN "status",
ADD COLUMN     "status" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Role" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt";

-- AlterTable
ALTER TABLE "Sale" DROP COLUMN "createdAt",
DROP COLUMN "discount",
DROP COLUMN "notes",
DROP COLUMN "patientId",
DROP COLUMN "saleNumber",
DROP COLUMN "subtotal",
DROP COLUMN "tax",
DROP COLUMN "total",
DROP COLUMN "updatedAt",
DROP COLUMN "userId",
ADD COLUMN     "customerId" INTEGER NOT NULL,
ADD COLUMN     "totalAmount" DECIMAL(65,30) NOT NULL,
ALTER COLUMN "date" DROP DEFAULT,
ALTER COLUMN "paymentMethod" SET NOT NULL,
ALTER COLUMN "status" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Unit" DROP COLUMN "symbol";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "isActive";

-- DropTable
DROP TABLE "InventoryAdjustment";

-- DropTable
DROP TABLE "OTCProductInfo";

-- DropTable
DROP TABLE "PrescriptionItem";

-- DropTable
DROP TABLE "Product";

-- DropTable
DROP TABLE "ProductCategory";

-- DropTable
DROP TABLE "ProductInventory";

-- DropTable
DROP TABLE "ProductPrice";

-- DropTable
DROP TABLE "PurchaseOrder";

-- DropTable
DROP TABLE "PurchaseOrderItem";

-- DropTable
DROP TABLE "SaleItem";

-- DropTable
DROP TABLE "StockMovement";

-- DropTable
DROP TABLE "Supplier";

-- DropTable
DROP TABLE "Transaction";

-- DropTable
DROP TABLE "_ManufacturerToProduct";

-- DropEnum
DROP TYPE "DrugSchedule";

-- DropEnum
DROP TYPE "InventoryAdjustmentReason";

-- DropEnum
DROP TYPE "PrescriptionStatus";

-- DropEnum
DROP TYPE "ProductType";

-- CreateTable
CREATE TABLE "DrugCategory" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "drugId" INTEGER,

    CONSTRAINT "DrugCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DrugPrice" (
    "id" SERIAL NOT NULL,
    "drugId" INTEGER NOT NULL,
    "costPrice" DECIMAL(65,30) NOT NULL,
    "sellingPrice" DECIMAL(65,30) NOT NULL,
    "strengthId" INTEGER,
    "formId" INTEGER,
    "effectiveDate" TIMESTAMP(3) NOT NULL,
    "manufacturerId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DrugPrice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Dosage" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "instruction" TEXT NOT NULL,

    CONSTRAINT "Dosage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PrescriptionDrug" (
    "id" SERIAL NOT NULL,
    "prescriptionId" INTEGER NOT NULL,
    "drugId" INTEGER NOT NULL,
    "daysSupply" INTEGER NOT NULL,
    "dosage" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "sellPrice" DECIMAL(65,30) NOT NULL,
    "discount" DECIMAL(65,30) NOT NULL,

    CONSTRAINT "PrescriptionDrug_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SaleDrug" (
    "id" SERIAL NOT NULL,
    "drugId" INTEGER NOT NULL,
    "saleId" INTEGER NOT NULL,
    "dosageCode" TEXT NOT NULL,
    "dosageInstruction" TEXT NOT NULL,
    "repeats" INTEGER NOT NULL,
    "quantity" DECIMAL(65,30) NOT NULL,
    "sellingPrice" DECIMAL(65,30) NOT NULL,
    "totalPrice" DECIMAL(65,30) NOT NULL,
    "strengthId" INTEGER NOT NULL,
    "formId" INTEGER NOT NULL,

    CONSTRAINT "SaleDrug_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_DrugToManufacturer" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_DrugToManufacturer_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "DrugCategory_code_key" ON "DrugCategory"("code");

-- CreateIndex
CREATE UNIQUE INDEX "DrugPrice_drugId_strengthId_formId_effectiveDate_key" ON "DrugPrice"("drugId", "strengthId", "formId", "effectiveDate");

-- CreateIndex
CREATE UNIQUE INDEX "Dosage_code_key" ON "Dosage"("code");

-- CreateIndex
CREATE INDEX "_DrugToManufacturer_B_index" ON "_DrugToManufacturer"("B");

-- CreateIndex
CREATE UNIQUE INDEX "Drug_registrationNo_key" ON "Drug"("registrationNo");

-- CreateIndex
CREATE UNIQUE INDEX "NextOfKin_name_patientId_key" ON "NextOfKin"("name", "patientId");

-- AddForeignKey
ALTER TABLE "DrugForm" ADD CONSTRAINT "DrugForm_drugId_fkey" FOREIGN KEY ("drugId") REFERENCES "Drug"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DrugStrength" ADD CONSTRAINT "DrugStrength_drugId_fkey" FOREIGN KEY ("drugId") REFERENCES "Drug"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DrugPrice" ADD CONSTRAINT "DrugPrice_drugId_fkey" FOREIGN KEY ("drugId") REFERENCES "Drug"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DrugPrice" ADD CONSTRAINT "DrugPrice_strengthId_fkey" FOREIGN KEY ("strengthId") REFERENCES "DrugStrength"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DrugPrice" ADD CONSTRAINT "DrugPrice_formId_fkey" FOREIGN KEY ("formId") REFERENCES "DrugForm"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DrugPrice" ADD CONSTRAINT "DrugPrice_manufacturerId_fkey" FOREIGN KEY ("manufacturerId") REFERENCES "Manufacturer"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Drug" ADD CONSTRAINT "Drug_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "DrugCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PasswordReset" ADD CONSTRAINT "PasswordReset_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Address" ADD CONSTRAINT "Address_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NextOfKin" ADD CONSTRAINT "NextOfKin_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MedicalRecord" ADD CONSTRAINT "MedicalRecord_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MedicalRecord" ADD CONSTRAINT "MedicalRecord_physicianId_fkey" FOREIGN KEY ("physicianId") REFERENCES "Physician"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Prescription" ADD CONSTRAINT "Prescription_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Prescription" ADD CONSTRAINT "Prescription_prescribedBy_fkey" FOREIGN KEY ("prescribedBy") REFERENCES "Physician"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PrescriptionDrug" ADD CONSTRAINT "PrescriptionDrug_prescriptionId_fkey" FOREIGN KEY ("prescriptionId") REFERENCES "Prescription"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PrescriptionDrug" ADD CONSTRAINT "PrescriptionDrug_drugId_fkey" FOREIGN KEY ("drugId") REFERENCES "Drug"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sale" ADD CONSTRAINT "Sale_prescriptionId_fkey" FOREIGN KEY ("prescriptionId") REFERENCES "Prescription"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sale" ADD CONSTRAINT "Sale_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Patient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaleDrug" ADD CONSTRAINT "SaleDrug_drugId_fkey" FOREIGN KEY ("drugId") REFERENCES "Drug"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaleDrug" ADD CONSTRAINT "SaleDrug_saleId_fkey" FOREIGN KEY ("saleId") REFERENCES "Sale"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaleDrug" ADD CONSTRAINT "SaleDrug_strengthId_fkey" FOREIGN KEY ("strengthId") REFERENCES "DrugStrength"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaleDrug" ADD CONSTRAINT "SaleDrug_formId_fkey" FOREIGN KEY ("formId") REFERENCES "DrugForm"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DrugToManufacturer" ADD CONSTRAINT "_DrugToManufacturer_A_fkey" FOREIGN KEY ("A") REFERENCES "Drug"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DrugToManufacturer" ADD CONSTRAINT "_DrugToManufacturer_B_fkey" FOREIGN KEY ("B") REFERENCES "Manufacturer"("id") ON DELETE CASCADE ON UPDATE CASCADE;
