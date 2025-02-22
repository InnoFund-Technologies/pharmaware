import prisma from "@server/lib/prisma";
import {IPatient} from "@src/types";

export class PatientService {
  getPatient(id: number) {
    return prisma.patient.findUnique({
      where: {
        id,
      },
    });
  }

  async getPatients() {
    return prisma.patient.findMany({})
  }

  // Create a new drug
  async createPatient(data: IPatient) {
    return prisma.patient.create({
      data
    });
  }

  // Create a new drug
  async createPatients(data: IPatient[]) {
    return prisma.patient.createMany({
      data
    });
  }


}