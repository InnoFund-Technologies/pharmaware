import prisma from "@server/lib/prisma";
import {TDrug} from "@features/drugs/middleware/drugMiddleware";
import {DosageService} from "./DosageService";
import {DrugFormService} from "./DrugFormService";
import {DrugCategoryService} from "./DrugCategoryService";
import {ManufacturerService} from "./ManufacturerService";
import {StrengthService} from "./StrengthService";
import {Prisma} from "@prisma/client";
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
   categories: string; // Category codes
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
            categories: true,
            dosages: true,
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
   async createDrug(drug: TDrug) {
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
            categories: {
               connect: drug.categoryIds?.map((id) => ({id}))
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
            categories: true,
            manufacturers: true,
            strength: true,
            dosages: true,
         },
      });

   }

   // Update an existing drug
   async updateDrug(id: number, drug: Partial<TDrug>) {
      return []
   }

   /**
    * Seeds drugs in batches with progress tracking and error handling
    * @param drugs Array of drug data to seed
    * @returns Result of the seeding operation
    */
   public async seedDrugs(drugs: DrugSeedData[]): Promise<SeedResult> {
      const BATCH_SIZE = 50;
      const result: SeedResult = {
         succeeded: 0,
         failed: 0,
         errors: []
      };

      console.log(chalk.blue.bold(`\nSeeding ${drugs.length} drugs in batches of ${BATCH_SIZE}...`));

      // Create progress bar
      const showLoader = (current: number, total: number) => {
         const progress = ((current / total) * 100).toFixed(2);
         process.stdout.write(`\rProcessing... ${progress}% complete`);
      };

      // Process drugs in batches
      const batches = chunk(drugs, BATCH_SIZE);

      for (const [batchIndex, batch] of batches.entries()) {
         showLoader(Math.min(batchIndex + BATCH_SIZE, batches.length), drugs.length);
         console.log(chalk.cyan(`\nProcessing batch ${batchIndex + 1}/${batches.length}`));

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
                  const strengthData = await this.parseStrengths(tx, drug.strength,);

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
                        code: drug.categories
                     }
                  });

                  // Find dosage IDs by code (if provided)
                  const dosages = drug.dosages
                     ? await tx.dosage.findMany({
                        where: {
                           code: {
                              in: drug.dosages
                           }
                        }
                     })
                     : [];

                  // Create the drug record
                  const createdDrug = await tx.drug.create({
                     data: {
                        registrationNo: drug.registrationNo,
                        tradeName: drug.tradeName,
                        genericName: drug.genericName,
                        dateRegistered: drug.dateRegistered,
                        expiryDate: drug.expiryDate,
                        quantity: drug.quantity,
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
                        // Connect to categories
                        categories: {
                           connect: {id: category?.id}
                        },
                     }
                  });

                  // Create strengths
                  for (const [index, strengthItem] of strengthData.entries()) {
                     await tx.drugStrength.create({
                        data: {
                           drugId: createdDrug.id,
                           value: strengthItem.value,
                           unitId: strengthItem.unitId,
                           isPrimary: index === 0, // First strength is primary
                           description: strengthItem.description
                        }
                     });
                  }

                  // Create dosage relations if any
                  if (dosages.length > 0) {
                     await Promise.all(
                        dosages.map(dosage =>
                           tx.drugDosage.create({
                              data: {
                                 drugId: createdDrug.id,
                                 dosageId: dosage.id
                              }
                           })
                        )
                     );
                  }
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

               console.error(chalk.red(`Error seeding drug ${drug.registrationNo} (${drug.tradeName}): ${error instanceof Error ? error.message : String(error)}`));
            }
         }
      }


      // Summary
      console.log(chalk.green.bold(`\n✓ Successfully seeded ${result.succeeded} drugs`));
      if (result.failed > 0) {
         console.log(chalk.red.bold(`✗ Failed to seed ${result.failed} drugs`));
      }

      return result;
   }

   /**
    * Parse strength strings into structured data
    * Handles both single strengths and multiple strengths
    */
   private async parseStrengths(tx: any, strengthInput?: string | string[]): Promise<Array<{
      value: number,
      unitId: number,
      description?: string
   }>> {
      if (!strengthInput) return [];
      const strengthStrings = Array.isArray(strengthInput) ? strengthInput : [strengthInput];
      const results: Array<{ value: number, unitId: number, description?: string }> = [];

      for (const strengthStr of strengthStrings) {
         // Parse the strength string
         const parsed = this.parseStrengthString(strengthStr);

         // Find or create the unit
         const unit = await tx.unit.upsert({
            where: {name: parsed.unit},
            update: {},
            create: {name: parsed.unit}
         });

         results.push({
            value: parsed.value,
            unitId: unit.id,
            description: parsed.description || strengthStr
         });
      }

      return results;
   }

   /**
    * Parse a strength string into value and unit
    * Handles formats like "500mg", "10 mg/ml", "60 g", etc.
    */
   private parseStrengthString(str: string): { value: number, unit: any, description?: string } {
      // Remove any parentheses and text within
      const cleanStr = str.replace(/\(.*?\)/g, '').trim();

      // Find the first number in the string
      const numberMatch = cleanStr.match(/(\d+(\.\d+)?)/);
      if (!numberMatch) {
         throw new Error(`Could not parse strength value from "${str}"`);
      }

      const value = parseFloat(numberMatch[0]);

      // Extract the unit - everything after the number, trimmed
      let unit = numberMatch.index && cleanStr.substring(numberMatch.index + numberMatch[0].length).trim();

      // Handle case where there's no space between number and unit (e.g., "500mg")
      if (unit === '') {
         unit = cleanStr.replace(/^[\d\s.]+/, '').trim();
      }

      return {
         value,
         unit,
         description: str // Keep the original string as description
      };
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

   // Pre-validate a batch of drugs to catch obvious issues before transaction
   private validateDrugBatch(drugs: TDrug[]): Array<{ registrationNo: string; error: string }> {
      const invalidDrugs: Array<{ registrationNo: string; error: string }> = [];

      for (const drug of drugs) {
         const errors: string[] = [];

         // Check required fields
         if (!drug.registrationNo) errors.push('Missing registration number');
         if (!drug.tradeName) errors.push('Missing trade name');
         if (!drug.genericName) errors.push('Missing generic name');

         // Check date formats
         if (drug.dateRegistered && isNaN(Date.parse(drug.dateRegistered.toString()))) {
            errors.push('Invalid registration date format');
         }

         if (drug.expiryDate && isNaN(Date.parse(drug.expiryDate.toString()))) {
            errors.push('Invalid expiry date format');
         }

         // Add to invalid list if any errors
         if (errors.length > 0) {
            invalidDrugs.push({
               registrationNo: drug.registrationNo || 'unknown',
               error: `Validation failed: ${errors.join(', ')}`
            });
         }
      }

      return invalidDrugs;
   }

   // Create and connect strengths using a consistent parsing approach
   private async createAndConnectStrengths(tx: Prisma.TransactionClient, drugId: number, strengths: string[]): Promise<void> {
      if (!strengths || strengths.length === 0) {
         throw new Error('No strength data provided');
      }

      // Parse strength data using a consistent approach that handles complex units
      const strengthData = strengths.map(strengthStr => {
         // Extract numeric part and unit part using regex
         const numericMatch = strengthStr.match(/^(\d+(?:\.\d+)?)/);
         const unitMatch = strengthStr.match(/[a-zA-Z/%]+(\s+[a-zA-Z/%]+)*/);

         if (!numericMatch || !unitMatch) {
            throw new Error(`Invalid strength format: ${strengthStr}`);
         }

         return {
            value: parseFloat(numericMatch[0]),
            unit: unitMatch[0].trim()
         };
      });

      // Find or create units as needed
      for (const {value, unit} of strengthData) {
         // Check if the unit exists
         let unitRecord = await tx.unit.findFirst({
            where: {
               name: {
                  equals: unit,
                  mode: 'insensitive'
               }
            }
         });

         // Create the unit if it doesn't exist
         if (!unitRecord) {
            unitRecord = await tx.unit.create({
               data: {name: unit}
            });
         }

         // Create the strength record
         await tx.drugStrength.create({
            data: {
               drugId,
               value,
               unitId: unitRecord.id,
               isPrimary: false
            }
         });
      }
   }
}