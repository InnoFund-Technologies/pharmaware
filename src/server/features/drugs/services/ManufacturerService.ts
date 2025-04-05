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
}