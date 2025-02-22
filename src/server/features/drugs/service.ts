import prisma from "@server/lib/prisma";
import {IDrug} from "@src/types";

export class DrugService {
    // Get all drugs
    async getDrugs() {
        return prisma.drug.findMany({});
    }

    // Get a single drug by ID
    async getDrug(id: string) {
        return prisma.drug.findUnique({
            where: { id },
        });
    }

    // Create a new drug
    async createDrug(data: IDrug) {
        return prisma.drug.create({
            data: {
                ...data,
                dateRegistered: new Date(data.dateRegistered),
                expiryDate: new Date(data.expiryDate),
            },
        });
    }
    // Create a new drug
    async createDrugs(drugs: IDrug[]) {
        return prisma.drug.createMany({
            data: drugs.map((drug) => ({
                ...drug,
                dateRegistered: new Date(drug.dateRegistered), // Convert to Date object
                expiryDate: new Date(drug.expiryDate), // Convert to Date object
            })),
        });
    }

    // Update an existing drug
    async updateDrug(
      id: string,
      data: {
          tradeName?: string;
          genericName?: string;
          registrationNo?: string;
          qrCode?: string;
          dateRegistered?: string;
          expiryDate?: string;
          form?: string;
          categoriesForDistribution?: string;
          strength?: string;
          manufacturer?: string;
          applicantName?: string;
          principalName?: string;
      }
    ) {
        return prisma.drug.update({
            where: { id },
            data: {
                ...data,
                ...(data.dateRegistered && { dateRegistered: new Date(data.dateRegistered) }),
                ...(data.expiryDate && { expiryDate: new Date(data.expiryDate) }),
            },
        });
    }

    // Delete a drug by ID
    async deleteDrug(id: string) {
        return prisma.drug.delete({
            where: { id },
        });
    }

    // Search drugs by trade name or generic name
    async searchDrugs(query: string) {
        return prisma.drug.findMany({
            where: {
                OR: [
                    { tradeName: { contains: query, mode: 'insensitive' } },
                    { genericName: { contains: query, mode: 'insensitive' } },
                ],
            },
        });
    }

    // Get drugs by manufacturer
    async getDrugsByManufacturer(manufacturer: string) {
        return prisma.drug.findMany({
            where: { manufacturer: { contains: manufacturer, mode: 'insensitive' } },
        });
    }

    // Get drugs that are expiring soon (within a given number of days)
    async getExpiringDrugs(days: number) {
        const today = new Date();
        const expiryDate = new Date(today);
        expiryDate.setDate(today.getDate() + days);

        return prisma.drug.findMany({
            where: {
                expiryDate: {
                    lte: expiryDate,
                    gte: today,
                },
            },
        });
    }

    // Get drugs by category for distribution
    async getDrugsByCategory(category: string) {
        return prisma.drug.findMany({
            where: { categoriesForDistribution: { contains: category, mode: 'insensitive' } },
        });
    }

    // Get drugs with pagination
    async getDrugsPaginated(skip: number, take: number) {
        return prisma.drug.findMany({
            skip,
            take,
        });
    }

    // Get total count of drugs
    async getDrugCount() {
        return prisma.drug.count();
    }
}