import prisma from "@server/lib/prisma";

export class PatientService {
  getPatient(id: string) {
    return prisma.patient.findUnique({
      where: {
        id,
      },
    });
  }

  async getPatients() {
    return prisma.patient.findMany({})
  }

}