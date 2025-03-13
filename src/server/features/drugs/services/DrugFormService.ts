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


}