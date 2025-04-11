import prisma from "@server/lib/prisma";
import {TCreateDrug, TUpdateDrug} from "@features/drugs/middleware/drugMiddleware";
import {DosageService} from "./DosageService";
import {DrugFormService} from "./DrugFormService";
import {DrugCategoryService} from "./DrugCategoryService";
import {ManufacturerService} from "./ManufacturerService";
import {StrengthService} from "./StrengthService";
import chalk from "chalk";
import {chunk} from 'lodash';

interface DrugSeedData {
   registrationNo: string;
   tradeName: string;
   genericName: string;
   dateRegistered: string;
   expiryDate: string;
   quantity?: number;
   negativeDispense?: boolean;
   hasPrePacks?: boolean;
   qrCode?: string;
   applicantName?: string;
   principalName?: string;
   strength: string | string[]; // Can be single string or array for multiple strengths
   forms: string[]; // Form codes
   category: string; // Category codes
   dosages?: string[]; // Dosage codes
   manufacturers: string[]; // Manufacturer names
}

interface SeedResult {
   succeeded: number;
   failed: number;
   errors: Array<{
      drug: DrugSeedData;
      error: string;
   }>;
}

export class DrugService {
   private dosageService: DosageService;
   private formService: DrugFormService;
   private categoryService: DrugCategoryService;
   private strengthService: StrengthService;
   private manufacturerService: ManufacturerService;

   constructor() {
      this.dosageService = new DosageService();
      this.formService = new DrugFormService();
      this.categoryService = new DrugCategoryService();
      this.manufacturerService = new ManufacturerService();
      this.strengthService = new StrengthService()
   }

   // Get all drugs
   async getDrugs() {
      return prisma.drug.findMany({
         include: {
            forms: true,
            manufacturers: true,
            strength: {
               where: {
                  isPrimary: true,
               },
               select: {
                  value: true,
                  unit: {
                     select: {
                        name: true
                     }
                  }
               }
            }
         }
      });
   }

   // Get a single drug by ID
   async getDrug(id: number) {
      return prisma.drug.findUnique({
         where: {id},
         include: {
            forms: true,
            manufacturers: true,
            strength: {
               select: {
                  id: true,
                  unit: {
                     select: {
                        id: true,
                        name: true
                     }
                  },
                  value: true,
               }
            },
            prices: true,
            prescriptions: true,
            sales: true,
         }
      });
   }

   // Delete drug
   async deleteDrug(id: number) {
      return prisma.drug.delete({
         where: {
            id
         }
      })
   }


   // Single drug creation method
   async createDrug(drug: TCreateDrug) {
      const category = await prisma.drugCategory.findUnique({
         where: {
            id: drug.category as unknown as number
         }
      })

      return prisma.drug.create({
         data: {
            registrationNo: drug.registrationNo,
            tradeName: drug.tradeName,
            genericName: drug.genericName,
            dateRegistered: drug.dateRegistered,
            expiryDate: drug.expiryDate,
            quantity: drug.quantity,
            negativeDispense: drug.negativeDispense || false,
            hasPrePacks: drug.hasPrePacks || false,
            applicantName: drug.applicantName,
            principalName: drug.principalName,
            forms: {
               connect: drug.formIds?.map((id) => ({id}))
            },
            category: {
               connect: category ? {
                  id: category?.id
               } : undefined
            },
            manufacturers: {
               connect: drug.manufacturerIds?.map((id) => ({id}))
            },
            strength: {
               create: drug.strengths?.map(strength => ({
                  value: strength.value,
                  isPrimary: strength.isPrimary,
                  description: strength.description,
                  unit: {
                     connect: {
                        id: strength.unitId
                     },
                  },
               })),
            }
         },
         include: {
            forms: true,
            manufacturers: true,
            strength: true,
         },
      });

   }

   // Update an existing drug
   async updateDrug(id: number, drug: Partial<TUpdateDrug>) {
      return prisma.drug.update({
         where: {id},
         data: {
            // Basic drug information
            registrationNo: drug.registrationNo,
            qrCode: drug.qrCode,
            tradeName: drug.tradeName,
            genericName: drug.genericName,
            dateRegistered: drug.dateRegistered,
            expiryDate: drug.expiryDate,
            quantity: drug.quantity,

            // System controls
            negativeDispense: drug.negativeDispense,
            hasPrePacks: drug.hasPrePacks,
            isActive: drug.isActive,

            // Classification
            category: drug.categoryId ? {connect: {id: drug.categoryId}} : undefined,
            forms: drug.forms ? {
               set: drug.forms.map((id) => ({id}))
            } : undefined,

            // Manufacturer information
            manufacturers: drug.manufacturers ? {
               set: drug.manufacturers.map((id) => ({id}))
            } : undefined,
            applicantName: drug.applicantName,
            principalName: drug.principalName,

         },
         select: Object.keys(drug).reduce((acc, key) => {
            return {
               ...acc,
               [key]: true
            }
         }, {})
      });
   }

   async seedDrugs(drugData: TCreateDrug[]) {
      try {
         // Simple loading spinner implementation
         const spinner = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
         let spinnerIndex = 0;
         let totalProcessed = 0;
         const totalDrugs = drugData.length;

         // Start loading indicator
         const loadingInterval = setInterval(() => {
            process.stdout.write(
               `\r${spinner[spinnerIndex++ % spinner.length]} Seeding drugs: ${totalProcessed}/${totalDrugs}`
            );
         }, 100);

         for (const drug of drugData) {
            // Parse strength into individual values and unit
            const strengthParts = drug.strength?.split(';').map(part => part.trim()) || [];
            const strengthValues = strengthParts.map(part => {
               const match = part.match(/^([\d.]+)\s*([a-zA-Z%]+(?:\/[a-zA-Z]+)?)?$/);
               return match ? {value: parseFloat(match[1]), unit: match[2] || 'mg'} : null;
            }).filter(Boolean) || [];

            // Create or connect DrugCategory
            const category = await prisma.drugCategory.upsert({
               where: {code: drug.category},
               update: {},
               create: {
                  code: drug.category,
                  name: drug.category,
                  description: `Category for ${drug.category}`,
               },
            });

            // Create or connect Manufacturers
            const manufacturers = await Promise.all(
               drug.manufacturers.map(async (name) => {
                  return prisma.manufacturer.upsert({
                     where: {name},
                     update: {},
                     create: {name},
                  });
               })
            );

            // Create or connect DrugForms
            const forms = await Promise.all(
               drug.forms.map(async (formCode) => {
                  return prisma.drugForm.upsert({
                     where: {code: formCode},
                     update: {},
                     create: {
                        code: formCode,
                        name: formCode,
                        description: `Form: ${formCode}`,
                        category: drug.category,
                     },
                  });
               })
            );

            // Create or connect the Drug record
            const newDrug = await prisma.drug.upsert({
               where: {registrationNo: drug.registrationNo},
               update: {},
               create: {
                  registrationNo: drug.registrationNo,
                  tradeName: drug.tradeName,
                  genericName: drug.genericName,
                  dateRegistered: new Date(drug.dateRegistered),
                  expiryDate: drug.expiryDate ? new Date(drug.expiryDate) : new Date(),
                  quantity: 0,
                  category: {connect: {id: category.id}},
                  applicantName: drug.applicantName,
                  principalName: drug.principalName,
                  manufacturers: {
                     connect: manufacturers.map(m => ({id: m.id})),
                  },
                  forms: {
                     connect: forms.map(f => ({id: f.id})),
                  },
               },
            });

            // Handle DrugStrengths
            for (const strength of strengthValues) {
               const unit = await prisma.unit.upsert({
                  where: {name: strength?.unit},
                  update: {},
                  create: {
                     name: strength?.unit ?? 'NA',
                  },
               });

               await prisma.drugStrength.upsert({
                  where: {
                     drugId_value_unitId: {
                        drugId: newDrug.id,
                        value: strength?.value ?? 0,
                        unitId: unit.id,
                     },
                  },
                  update: {},
                  create: {
                     drug: {connect: {id: newDrug.id}},
                     value: strength?.value ?? 0,
                     unit: {connect: {id: unit.id}},
                     isPrimary: strengthValues.length === 1,
                     description: `Strength for ${drug.tradeName}`,
                  },
               });
            }

            totalProcessed++; // Increment progress counter
         }

         // Clear loading interval and print completion message
         clearInterval(loadingInterval);
      } catch (error) {
         console.error('Error seeding drugs:', error);
      }
   }

   /**
    * Seeds drugs in batches with progress tracking and error handling
    * @param drugs Array of drug data to seed
    * @returns Result of the seeding operation
    */
   public async createDrugs(drugs: DrugSeedData[]): Promise<SeedResult> {
      const BATCH_SIZE = 50;
      const result: SeedResult = {
         succeeded: 0,
         failed: 0,
         errors: []
      };


      // Create progress bar
      const showLoader = (current: number, total: number) => {
         const progress = ((current / total) * 100).toFixed(2);
         process.stdout.write(`\rProcessing... ${progress}% complete`);
      };

      // Process drugs in batches
      const batches = chunk(drugs, BATCH_SIZE);

      for (const [batchIndex, batch] of batches.entries()) {
         showLoader(Math.min(batchIndex + BATCH_SIZE, batches.length), drugs.length);
         for (const drug of batch) {
            try {
               // Process individual drug within a transaction
               await prisma.$transaction(async (tx) => {
                  // Find or create manufacturers
                  const manufacturerIds = await Promise.all(
                     drug.manufacturers.map(async (name) => {
                        const manufacturer = await tx.manufacturer.upsert({
                           where: {name},
                           update: {},
                           create: {name}
                        });
                        return manufacturer.id;
                     })
                  );

                  // Parse and validate strengths
                  // const strengthData = await this.parseStrengths(tx, drug.strength);

                  // Find form IDs by code
                  const forms = await tx.drugForm.findMany({
                     where: {
                        code: {
                           in: drug.forms
                        }
                     }
                  });

                  // Find category IDs by code
                  const category = await tx.drugCategory.findUnique({
                     where: {
                        code: drug.category
                     }
                  });

                  // Create the drug record
                  await tx.drug.create({
                     data: {
                        registrationNo: drug.registrationNo,
                        tradeName: drug.tradeName,
                        genericName: drug.genericName,
                        dateRegistered: drug.dateRegistered ? new Date(drug.dateRegistered) : new Date(),
                        expiryDate: drug.expiryDate ? new Date(drug.expiryDate) : new Date(),
                        quantity: drug.quantity ?? 0,
                        negativeDispense: drug.negativeDispense || false,
                        hasPrePacks: drug.hasPrePacks || false,
                        qrCode: drug.qrCode,
                        applicantName: drug.applicantName,
                        principalName: drug.principalName,
                        // Connect to manufacturers
                        manufacturers: {
                           connect: manufacturerIds.map(id => ({id}))
                        },
                        // Connect to forms
                        forms: {
                           connect: forms.map(form => ({id: form.id}))
                        },
                        // Connect a category
                        category: {
                           connect: {id: category?.id}
                        },
                     }
                  });

                  // Create strengths
                  // for (const [index, strengthItem] of strengthData.entries()) {
                  //    await tx.drugStrength.create({
                  //       data: {
                  //          drugId: createdDrug.id,
                  //          value: strengthItem.value,
                  //          unitId: strengthItem.unitId,
                  //          isPrimary: index === 0, // First strength is primary
                  //          description: strengthItem.description
                  //       }
                  //    });
                  // }
               });

               // Update success count
               result.succeeded++;

            } catch (error) {
               // Handle and record error
               result.failed++;
               result.errors.push({
                  drug,
                  error: error instanceof Error ? error.message : String(error)
               });
            }
         }
      }

      if (result.failed > 0) {
         console.log(chalk.red.bold(`✗ Failed to seed ${result.failed} drugs`));
      }

      return result;
   }

   // New helper methods:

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

}