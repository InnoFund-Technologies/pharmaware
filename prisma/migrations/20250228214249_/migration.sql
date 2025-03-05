/*
  Warnings:

  - You are about to drop the column `negativeDespense` on the `Drug` table. All the data in the column will be lost.
  - You are about to drop the column `strength` on the `Drug` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Drug" DROP COLUMN "negativeDespense",
DROP COLUMN "strength",
ADD COLUMN     "hasPrePacks" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "negativeDispense" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "quantity" DECIMAL(65,30) NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "Unit" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Unit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DrugStrength" (
    "id" SERIAL NOT NULL,
    "drugId" INTEGER NOT NULL,
    "value" DOUBLE PRECISION NOT NULL,
    "unitId" INTEGER NOT NULL,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DrugStrength_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Unit_name_key" ON "Unit"("name");

-- CreateIndex
CREATE UNIQUE INDEX "DrugStrength_drugId_value_unitId_key" ON "DrugStrength"("drugId", "value", "unitId");

-- AddForeignKey
ALTER TABLE "DrugStrength" ADD CONSTRAINT "DrugStrength_drugId_fkey" FOREIGN KEY ("drugId") REFERENCES "Drug"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DrugStrength" ADD CONSTRAINT "DrugStrength_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "Unit"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
