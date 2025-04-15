import prisma from "@server/lib/prisma";
import {IPhysician} from "@src/types";

export class PhysicianService {
   async createPhysician(physician: IPhysician) {
      return prisma.physician.create({
         data: physician
      })
   }

   async getPhysicians() {
      return prisma.physician.findMany({})
   }

   async createPhysicians(physicians: IPhysician[]) {
      return prisma.physician.createMany({
         data: physicians.map((physician) => physician)
      })
   }
}