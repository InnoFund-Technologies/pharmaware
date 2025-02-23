import prisma from "@server/lib/prisma";
import {Prisma} from "@prisma/client"
import {IDrug, IManufacturer} from "@src/types";
import {DosageService} from "@features/drugs/services/dosageService";
import {TDosageForm, TDrug, TDrugCategory, TDrugForm} from "@features/drugs/middleware";

export class DrugService extends DosageService {
  // Get all drugs
  async getDrugs() {
    return prisma.drug.findMany({});
  }

  // Get a single drug by ID
  async getDrug(id: number) {
    return prisma.drug.findUnique({
      where: {id},
    });
  }

  // Create a new drug
  async createDrug(data: TDrug) {
    const {form, categoriesForDistribution, manufacturers, ...drug} = data

    const forms = await this.getFormByCode(form)

    const category = await this.getCategory({
      code: categoriesForDistribution
    })

    const manufacturerIds = await this.getManufacturerByName(manufacturers)


    if (!category || forms.length === 0 || manufacturerIds.length === 0) {
      return null
    }

    return prisma.drug.create({
      data: {
        ...drug,
        forms: {
          connect: forms.map(({id}) => ({id})),
        },
        manufacturers: {
          connect: manufacturerIds.map(({id}) => ({id}))
        },
        category: {
          connect: {
            id: category.id
          }
        },
        dateRegistered: data.dateRegistered ? new Date(data.dateRegistered) : new Date(),
        expiryDate: data.expiryDate ? new Date(data.expiryDate) : new Date(),
      },
    });
  }

  // Create a new drug
  async createDrugs(drugs: TDrug[]) {
    const data = await Promise.all(drugs.map(async (drug) => {
      return this.createDrug(drug)
    }))
    return {count: data.length}
  }

  async updateDrug(
    id: number,
    data: Partial<IDrug>
  ) {
    const processedData = {
      ...data,
      ...(data?.dateRegistered && {dateRegistered: new Date(data.dateRegistered)}),
      ...(data?.expiryDate && {expiryDate: new Date(data.expiryDate)}),
    };

    return prisma.drug.update({
      where: {id},
      data: processedData,
      select: Object.keys(processedData).reduce((acc, key) => ({
        ...acc,
        [key]: true
      }), {})
    });
  }

  // Delete a drug by ID
  async deleteDosage(id: number) {
    return prisma.drug.delete({
      where: {id},
    });
  }

  // Get all dosages
  async getDosages() {
    return prisma.dosage.findMany({});
  }

  // Get a single dosage by
  async getDosage(key: { id?: number; code?: string }) {
    const conditions: Prisma.DosageWhereInput[] = []; // Explicitly define type

    if (key.id) conditions.push({id: key.id});
    if (key.code) conditions.push({code: key.code});

    return prisma.dosage.findFirst({
      where: conditions.length > 0 ? {OR: conditions} : {}, // Ensure Prisma gets a valid object
    });
  }

  // Create a new dosage
  async createDosage(data: TDosageForm) {
    return prisma.dosage.create({
      data,
    });
  }

  // Create a new dosages
  async createDosages(data: TDosageForm[]) {
    return prisma.dosage.createMany({
      data,
    });
  }

  async createCategory(data: TDrugCategory[]) {
    return prisma.drugCategory.createMany({
      data
    })
  }

  async createDrugForms(data: TDrugForm[]) {
    return prisma.drugForm.createMany({
      data,
      skipDuplicates: true,
    })
  }

  // Get a single dosage by
  async getFormByCode(codes: string[]) {
    return prisma.drugForm.findMany({
      where: {
        code: {
          in: codes,
          mode: "insensitive"
        }
      }
    });
  }

  // Get a single dosage by
  async getCategory(key: { id?: number; code?: string }) {
    const conditions: Prisma.DrugCategoryWhereInput[] = []; // Explicitly define type

    if (key.id) conditions.push({id: key.id});
    if (key.code) conditions.push({code: key.code});

    return prisma.drugCategory.findFirst({
      where: conditions.length > 0 ? {OR: conditions} : {}, // Ensure Prisma gets a valid object
    });
  }

  // Get manufacturer by name
  async getManufacturerByName(names: string[]) {
    return prisma.manufacturer.findMany({
      where: {
        name: {
          in: names,
          mode: 'insensitive'
        }
      }
    })
  }

  async createManufacturer(data: Omit<IManufacturer, 'id'>[]) {
    return prisma.manufacturer.createMany({
      data
    })
  }

  // Search drugs by trade name or generic name
  async searchDrugs(query: string) {
    return prisma.drug.findMany({
      where: {
        OR: [
          {tradeName: {contains: query, mode: 'insensitive'}},
          {genericName: {contains: query, mode: 'insensitive'}},
        ],
      },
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