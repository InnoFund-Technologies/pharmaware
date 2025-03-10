import prisma from "@server/lib/prisma";
import {TDrugForm} from "../middleware/formMiddleware";
import {IDrugForm} from "@src/types";

export class DrugFormService {
   async getForms(): Promise<IDrugForm[] | null> {
      return prisma.drugForm.findMany({})
   }

   // Get forms by code
   async getFormsByCode(codes: string[]) {
      return prisma.drugForm.findMany({
         where: {
            code: {
               in: codes,
               mode: "insensitive",
            },
         },
      });
   }

   // Create multiple drug forms
   async createForms(data: TDrugForm[]) {
      return prisma.drugForm.createMany({
         data,
         skipDuplicates: true,
      });
   }

// Connect forms to a drug
   async connectFormsToDrug(drugId: number, formIds: number[]) {
      if (!formIds || formIds.length === 0) return null;

      // 1. Verify Drug exists
      const drug = await prisma.drug.findUnique({
         where: {id: drugId},
         select: {id: true}
      });

      if (!drug) {
         throw new Error(`Drug with ID ${drugId} not found`);
      }

      // 2. Verify all Form IDs exist
      const existingForms = await prisma.drugForm.findMany({
         where: {id: {in: formIds}},
         select: {id: true}
      }) as { id: number }[];

      const missingForms = formIds.filter(id =>
         !existingForms.some(form => form.id === id)
      );

      if (missingForms.length > 0) {
         throw new Error(`DrugForm IDs not found: ${missingForms.join(", ")}`);
      }

      // 3. Connect valid relationships
      return prisma.drug.update({
         where: {id: drugId},
         data: {
            forms: {
               connect: formIds.map(id => ({id}))
            }
         }
      });
   }
}