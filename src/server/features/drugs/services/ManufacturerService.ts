import prisma from "@server/lib/prisma";
import {IManufacturer} from "@src/types";

export class ManufacturerService {
   // Get manufacturers by name
   async getManufacturersByName(names: string[]) {
      return prisma.manufacturer.findMany({
         where: {
            name: {
               in: names,
               mode: 'insensitive'
            }
         }
      });
   }

   async getManufacturers() {
      return prisma.manufacturer.findMany({})
   }

   // Create manufacturers
   async createManufacturers(data: Omit<IManufacturer, 'id'>[]) {
      return prisma.manufacturer.createMany({
         data,
         skipDuplicates: true
      });
   }

   async connectManufacturersToDrug(drugId: number, manufacturerIds: number[]) {
      if (!manufacturerIds || manufacturerIds.length === 0) return null;

      // 1. Verify Drug exists
      const drug = await prisma.drug.findUnique({
         where: {id: drugId},
         select: {id: true}
      });

      if (!drug) {
         throw new Error(`Drug with ID ${drugId} not found`);
      }

      // 2. Verify all Manufacturer IDs exist
      const existingManufacturers = await prisma.manufacturer.findMany({
         where: {id: {in: manufacturerIds}},
         select: {id: true}
      }) as { id: number }[];

      const missingManufacturers = manufacturerIds.filter(id =>
        !existingManufacturers.some(manufacturer => manufacturer.id === id)
      );

      if (missingManufacturers.length > 0) {
         throw new Error(`Manufacturer IDs not found: ${missingManufacturers.join(", ")}`);
      }

      // 3. Connect manufacturers to the drug
      return prisma.drug.update({
         where: {id: drugId},
         data: {
            manufacturers: {
               connect: manufacturerIds.map(id => ({id}))
            }
         }
      });
   }
}