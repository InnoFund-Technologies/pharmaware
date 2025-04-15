/*
  Warnings:

  - Added the required column `relationship` to the `NextOfKin` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Relationship" AS ENUM ('SPOUSE', 'PARTNER', 'PARENT', 'CHILD', 'SIBLING', 'GRANDPARENT', 'GRANDCHILD', 'AUNT', 'UNCLE', 'NIECE', 'NEPHEW', 'COUSIN', 'GUARDIAN', 'FRIEND', 'OTHER');

-- AlterTable
ALTER TABLE "NextOfKin" ADD COLUMN     "relationship" "Relationship" NOT NULL;
