/*
  Warnings:

  - A unique constraint covering the columns `[name,patientId]` on the table `NextOfKin` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "NextOfKin_name_patientId_key" ON "NextOfKin"("name", "patientId");
