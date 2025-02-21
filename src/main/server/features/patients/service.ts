import prisma from "@main/prisma";

export class PatientService {
  async getAll() {
    return prisma.patient.findMany({})
  }

}