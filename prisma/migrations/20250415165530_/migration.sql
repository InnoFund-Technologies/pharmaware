/*
  Warnings:

  - Changed the type of `relationship` on the `NextOfKin` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "KinRelationship" AS ENUM ('SPOUSE', 'PARTNER', 'PARENT', 'CHILD', 'SIBLING', 'GRANDPARENT', 'GRANDCHILD', 'AUNT', 'UNCLE', 'NIECE', 'NEPHEW', 'COUSIN', 'GUARDIAN', 'FRIEND', 'OTHER');

-- AlterTable
ALTER TABLE "NextOfKin" DROP COLUMN "relationship",
ADD COLUMN     "relationship" "KinRelationship" NOT NULL;

-- DropEnum
DROP TYPE "Relationship";
