import prisma from "@server/lib/prisma";
import {TDosageForm} from "@features/drugs/middleware/dosageMiddleware";
import {Prisma} from "@prisma/client";

export class DosageService {
   // Delete a dosage
   async deleteDosage(id: number) {
      return prisma.dosage.delete({
         where: {id},
      });
   }

   // Get all dosages
   async getDosages() {
      return prisma.dosage.findMany({});
   }

   // Update dosage all dosages
   async updateDosage(
     id: number,
     data: TDosageForm
   ) {

      return prisma.dosage.update({
         where: {id},
         data: data,
      });
   }

   // Get a single dosage by
   async getDosage(key: { id?: number; code?: string }) {
      const conditions: Prisma.DosageWhereInput[] = []; // Explicitly define type

      if (key.id) conditions.push({id: key.id});
      if (key.code) conditions.push({code: key.code});

      return prisma.dosage.findFirst({
         where: conditions.length > 0 ? {OR: conditions} : {}, // Ensure Prisma gets a valid object
      });
   }

   // Create a new dosage
   async createDosage(data: TDosageForm) {
      return prisma.dosage.create({
         data,
      });
   }

   // Create a new dosages
   async createDosages(data: TDosageForm[]) {
      return prisma.dosage.createMany({
         data,
      });
   }

   async connectDosagesToDrug(drugId: number, dosages?: number[]) {
      if (!dosages || dosages.length === 0) return null;

      return prisma.drug.update({
         where: { id: drugId },
         data: {
            dosages: {
               // Create new DrugDosage records to connect the drug to the dosages
               create: dosages.map((dosageId) => ({
                  dosage: {
                     connect: { id: dosageId },
                  },
               })),
            },
         },
      });
   }


}