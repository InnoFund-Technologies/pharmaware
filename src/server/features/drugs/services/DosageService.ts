import prisma from "@server/lib/prisma";
import {Prisma} from "@prisma/client";
import {IDosageForm} from "@src/types";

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
      data: IDosageForm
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
   async createDosage(data: IDosageForm) {
      return prisma.dosage.create({
         data,
      });
   }

   // Create a new dosages
   async createDosages(data: IDosageForm[]) {
      return prisma.dosage.createMany({
         data,
      });
   }

}