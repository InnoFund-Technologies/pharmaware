import {TPhysician} from "@features/patients/middleware/physicianMiddleware";
import prisma from "@server/lib/prisma";

export class PhysicianService {
   async createPhysician(physician: TPhysician) {
      return prisma.physician.create({
         data: physician
      })
   }

   async createPhysicians(physicians: TPhysician[]) {
      return prisma.physician.createMany({
         data: physicians.map((physician) => physician)
      })
   }
}