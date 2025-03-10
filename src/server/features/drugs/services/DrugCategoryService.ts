import prisma from "@server/lib/prisma";
import {Prisma} from "@prisma/client";
import {TDrugCategory} from "@features/drugs/middleware/categoryMiddleware";

export class DrugCategoryService {
   // Get a single category
   async getCategory(key: { id?: number; code?: string }) {
      const conditions: Prisma.DrugCategoryWhereInput[] = [];

      if (key.id) conditions.push({id: key.id});
      if (key.code) conditions.push({code: key.code});

      return prisma.drugCategory.findFirst({
         where: conditions.length > 0 ? {OR: conditions} : {},
      });
   }

   async getCategories() {
      return prisma.drugCategory.findMany({})
   }

   // Create multiple categories
   async createCategory(data: TDrugCategory) {
      const {drugId, ...category} = data;
      return prisma.drugCategory.create({
         data: {
            ...category,
            drug: {
               connect: drugId ? {
                  id: drugId
               } : undefined
            }
         }
      });
   }

   // Create multiple categories
   async createCategories(categories: TDrugCategory[]) {
      return prisma.drugCategory.createMany({
         data: categories.map((data) => {
            const {drugId, ...category} = data
            return ({
               ...category,
               drug: drugId ? {
                  connect: {
                     id: drugId
                  }
               } : undefined
            })
         })
      });
   }

   // Connect category to a drug
   async connectCategoryToDrug(drugId: number, categoryId?: number | null) {
      if (!categoryId) return null;

      // Check if the Drug record exists
      const drug = await prisma.drug.findUnique({
         where: {id: drugId},
      });

      if (!drug) {
         throw new Error(`Drug with ID ${drugId} not found.`);
      }

      return prisma.drug.update({
         where: {id: drugId},
         data: {
            categories: {
               connect: {id: categoryId}
            }
         }
      });
   }
}