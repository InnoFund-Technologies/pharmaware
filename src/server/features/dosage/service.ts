import prisma from "@server/lib/prisma";
import {IDosage} from "@src/types";

export class DosageService {
  // Get all dosages
  async getDosages() {
    return prisma.dosage.findMany({});
  }

  // Get a single dosage by ID
  async getDosageById(id: number) {
    return prisma.dosage.findUnique({
      where: {id},
    });
  }

  // Create a new dosage
  async createDosage(data: Omit<IDosage, 'id'>) {
    return prisma.dosage.create({
      data,
    });
  }

  // Create a new dosages
  async createDosages(data: Omit<IDosage, 'id'>[]) {
    return prisma.dosage.createMany({
      data,
    });
  }

  // Update an existing dosage
  async updateDosage(id: number, data: {
    code?: string;
    instruction?: string;
    // Add other fields as needed
  }) {
    return prisma.dosage.update({
      where: {id},
      data,
    });
  }

  // Delete a dosage
  async deleteDosage(id: number) {
    return prisma.dosage.delete({
      where: {id},
    });
  }
}