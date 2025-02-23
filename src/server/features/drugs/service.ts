import prisma from "@server/lib/prisma";
import {Prisma} from "@prisma/client"
import {IDrug, IManufacturer} from "@src/types";
import {TDosageForm, TDrug, TDrugCategory, TDrugForm} from "@features/drugs/middleware";

interface DrugCreationResult {
  count: number;
  failedRegistrations: Array<{
    registrationNo: string;
    error: string;
  }>;
}


export class DrugService {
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
    const {form, categoriesForDistribution, manufacturers, dosages, ...drug} = data;

    const forms = await this.getFormByCode(form);
    const category = await this.getCategory({code: categoriesForDistribution});
    const manufacturerIds = await this.getManufacturerByName(manufacturers);

    if (!category || forms.length === 0 || manufacturerIds.length === 0) {
      return null;
    }

    return prisma.$transaction(async (tx) => {
      const createdDrug = await tx.drug.create({
        data: {
          ...drug,
          dateRegistered: data.dateRegistered ? new Date(data.dateRegistered) : new Date(),
          expiryDate: data.expiryDate ? new Date(data.expiryDate) : new Date(),
        },
      });

      // Create relationships in parallel
      await Promise.all([
        // Connect forms
        tx.drugForm.updateMany({
          where: {id: {in: forms.map(f => f.id)}},
          data: {drugId: createdDrug.id}
        }),

        // Connect manufacturers
        tx.drug.update({
          where: {id: createdDrug.id},
          data: {
            manufacturers: {
              connect: manufacturerIds.map(({id}) => ({id}))
            }
          }
        }),

        // Connect categories
        tx.drugCategory.update({
          where: {id: category.id},
          data: {drugId: createdDrug.id}
        }),

        // Connect dosages if provided
        dosages && tx.drugDosage.createMany({
          data: dosages.map((dosageId) => ({
            drugId: createdDrug.id,
            dosageId
          }))
        })
      ]);

      return createdDrug;
    });
  }


  async createDrugs(drugs: TDrug[]): Promise<DrugCreationResult> {
    let created = 0;
    const BATCH_SIZE = 25;
    const failedRegistrations: Array<{ registrationNo: string; error: string }> = [];

    // Function to display a loader with progress
    const showLoader = (current: number, total: number) => {
      const progress = ((current / total) * 100).toFixed(2);
      process.stdout.write(`\rProcessing... ${progress}% complete`);
    };

    // Start processing
    console.log('Starting drug creation process...');

    for (let i = 0; i < drugs.length; i += BATCH_SIZE) {
      const batch = drugs.slice(i, i + BATCH_SIZE);

      try {
        await prisma.$transaction(async (tx) => {
          // Create base drug records
          const createdDrugs = await tx.drug.createMany({
            data: batch.map(({form, categoriesForDistribution, manufacturers, dosages, ...drug}) => ({
              ...drug,
              dateRegistered: drug.dateRegistered ? new Date(drug.dateRegistered) : new Date(),
              expiryDate: drug.expiryDate ? new Date(drug.expiryDate) : new Date(),
            })),
            skipDuplicates: true
          });

          created += createdDrugs.count;

          // Process each drug's relationships individually
          await Promise.all(
            batch.map(async (drugData) => {
              try {
                // Find the created drug
                const drug = await tx.drug.findUnique({
                  where: {registrationNo: drugData.registrationNo}
                });

                if (!drug) {
                  failedRegistrations.push({
                    registrationNo: drugData.registrationNo,
                    error: 'Failed to create base drug record'
                  });
                  return;
                }

                // Get related records
                const [forms, category, manufacturers] = await Promise.all([
                  this.getFormByCode(drugData.form).catch(() => []),
                  this.getCategory({code: drugData.categoriesForDistribution}).catch(() => null),
                  this.getManufacturerByName(drugData.manufacturers).catch(() => [])
                ]);

                // Track missing relationships
                const missingRelations: string[] = [];
                if (!forms.length) missingRelations.push('forms');
                if (!category) missingRelations.push('category');
                if (!manufacturers.length) missingRelations.push('manufacturers');

                if (missingRelations.length > 0) {
                  failedRegistrations.push({
                    registrationNo: drugData.registrationNo,
                    error: `Missing relationships: ${missingRelations.join(', ')}`
                  });
                  return;
                }

                // Create relationship connections
                await Promise.all([
                  // Connect forms
                  tx.drug.update({
                    where: {id: drug.id},
                    data: {
                      forms: {
                        connect: forms.map(f => ({id: f.id}))
                      }
                    }
                  }),

                  // Connect category
                  tx.drug.update({
                    where: {id: drug.id},
                    data: {
                      categories: {
                        connect: category?.id ? {id: category.id} : undefined
                      }
                    }
                  }),

                  // Connect manufacturers
                  tx.drug.update({
                    where: {id: drug.id},
                    data: {
                      manufacturers: {
                        connect: manufacturers.map(m => ({id: m.id}))
                      }
                    }
                  }),

                  // Connect dosages if present
                  drugData.dosages && tx.drugDosage.createMany({
                    data: drugData.dosages.map(dosageId => ({
                      drugId: drug.id,
                      dosageId
                    }))
                  })
                ]).catch((error) => {
                  failedRegistrations.push({
                    registrationNo: drugData.registrationNo,
                    error: `Failed to create relationships: ${error.message}`
                  });
                });
              } catch (error) {
                failedRegistrations.push({
                  registrationNo: drugData.registrationNo,
                  error: error instanceof Error ? error.message : 'Unknown error during processing'
                });
              }
            })
          );
        }, {
          timeout: 30000
        });

        // Update loader after each batch
        showLoader(i + BATCH_SIZE, drugs.length);

      } catch (error) {
        console.error(`\nError processing batch starting at index ${i}:`, error);
        // Add all drugs in the failed batch to failedRegistrations
        batch.forEach(drug => {
          failedRegistrations.push({
            registrationNo: drug.registrationNo,
            error: error instanceof Error ? error.message : 'Batch processing failed'
          });
        });
        // Continue with next batch
        continue;
      }
    }

    // Clear the loader and display final message
    process.stdout.write('\n'); // Move to a new line after loader
    console.log('Drug creation process completed.');

    return {
      count: created,
      failedRegistrations
    };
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

  // Delete a dosage
  async deleteDosage(id: number) {
    return prisma.dosage.delete({
      where: {id},
    });
  }

  // Get all dosages
  async getDosages() {
    return prisma.dosage.findMany({});
  }

  // Update dosage all dosages
  async updateDosage(
    id: number,
    data: TDosageForm
  ) {

    return prisma.dosage.update({
      where: {id},
      data: data,
    });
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