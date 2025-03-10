import prisma from "@server/lib/prisma";
import {TDrug} from "@features/drugs/middleware/drugMiddleware";
import {DosageService} from "./DosageService";
import {DrugFormService} from "./DrugFormService";
import {DrugCategoryService} from "./DrugCategoryService";
import {ManufacturerService} from "./ManufacturerService";
import {StrengthService} from "./StrengthService";
import {Prisma} from "@prisma/client";
import {IDrugCategory, IDrugForm} from "@src/types";

interface DrugCreationResult {
   count: number;
   failedRegistrations: Array<{
      registrationNo: string;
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

   async createDrugs(drugs: TDrug[]): Promise<DrugCreationResult> {
      let created = 0;
      const BATCH_SIZE = 25;
      const failedRegistrations: Array<{ registrationNo: string; error: string }> = [];

      // Function to display a loader with progress
      const showLoader = (current: number, total: number) => {
         const progress = ((current / total) * 100).toFixed(2);
         process.stdout.write(`\rProcessing... ${progress}% complete`);
      };

      // Helper function to parse strength strings (e.g., "400mg" -> { value: 400, unit: "mg" })
      const parseStrength = async (tx: Prisma.TransactionClient, strengthStr: string) => {
         // Normalize the strength string by trimming and removing any extra spaces
         const normalizedStr = strengthStr.trim().replace(/\s+/g, ' ');

         // Handle multiple strengths (take the first one as primary)
         if (normalizedStr.includes(';')) {
            const firstStrength = normalizedStr.split(';')[0].trim();
            return parseStrength(tx, firstStrength);
         }

         // Handle fraction-style strengths (like 250mg/5ml)
         if (normalizedStr.includes('/')) {
            // For cases like "250mg/5ml"
            const fractionalMatch = normalizedStr.match(/^(\d+(?:\.\d+)?)([a-zA-Z]+)\/(\d+(?:\.\d+)?)([a-zA-Z]+)$/);
            if (fractionalMatch) {
               const [, valueStr, unitName] = fractionalMatch;
               const value = parseFloat(valueStr);

               // Create a combined unit name like "mg/ml"
               const combinedUnitName = `${unitName}/${fractionalMatch[4]}`;

               // Find or create the unit
               let unit = await tx.unit.findUnique({
                  where: {name: combinedUnitName}
               });

               if (!unit) {
                  unit = await tx.unit.create({
                     data: {name: combinedUnitName}
                  });
               }

               return {value, unitId: unit.id};
            }

            // For cases like "250/200 mg"
            const ratioMatch = normalizedStr.match(/^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)\s*([a-zA-Z]+)$/);
            if (ratioMatch) {
               const [, numeratorStr, , unitName] = ratioMatch;
               const value = parseFloat(numeratorStr);

               // Find or create the unit
               let unit = await tx.unit.findUnique({
                  where: {name: unitName}
               });

               if (!unit) {
                  unit = await tx.unit.create({
                     data: {name: unitName}
                  });
               }

               return {value, unitId: unit.id};
            }
         }

         // Handle percentage notations
         if (normalizedStr.includes('%')) {
            const percentMatch = normalizedStr.match(/^([\d.]+)\s*%\s*(?:\(([a-z]\/[a-z])\))?$/i);
            if (percentMatch) {
               const value = parseFloat(percentMatch[1]);
               // Use "% w/v" or "%" as unit name
               const unitName = percentMatch[2] ? `% ${percentMatch[2]}` : '%';

               // Find or create the unit
               let unit = await tx.unit.findUnique({
                  where: {name: unitName}
               });

               if (!unit) {
                  unit = await tx.unit.create({
                     data: {name: unitName}
                  });
               }

               return {value, unitId: unit.id};
            }
         }

         // Standard format with or without spaces
         const standardMatch = normalizedStr.match(/^(\d+(?:\.\d+)?)\s*([a-zA-Z]+)$/);
         if (standardMatch) {
            const [, valueStr, unitName] = standardMatch;
            const value = parseFloat(valueStr);

            // Find or create the unit
            let unit = await tx.unit.findUnique({
               where: {name: unitName}
            });

            if (!unit) {
               unit = await tx.unit.create({
                  data: {name: unitName}
               });
            }

            return {value, unitId: unit.id};
         }

         throw new Error(`Invalid strength format: ${strengthStr}`);
      };

      for (let i = 0; i < drugs.length; i += BATCH_SIZE) {
         const batch = drugs.slice(i, i + BATCH_SIZE);
         showLoader(Math.min(i + BATCH_SIZE, drugs.length), drugs.length);

         try {
            // Pre-validate the batch before starting transaction
            const invalidDrugs = this.validateDrugBatch(batch);
            invalidDrugs.forEach(({registrationNo, error}) => {
               failedRegistrations.push({registrationNo, error});
            });

            // Filter out invalid drugs
            const validDrugs = batch.filter(drug =>
               !invalidDrugs.some(invalid => invalid.registrationNo === drug.registrationNo)
            );

            if (validDrugs.length === 0) {
               console.warn(`\nSkipping batch starting at index ${i}: No valid drugs found`);
               continue;
            }

            await prisma.$transaction(async (tx) => {
               // Create base drug records
               const createdDrugs = await tx.drug.createMany({
                  data: validDrugs.map((
                     {
                        forms: _,
                        categories: __,
                        manufacturers: ___,
                        strength: ____,
                        dosages: _____,
                        ...drug
                     }) => ({
                     ...drug,
                     dateRegistered: drug.dateRegistered ? new Date(drug.dateRegistered) : new Date(),
                     expiryDate: drug.expiryDate ? new Date(drug.expiryDate) : new Date(),
                  })),
                  skipDuplicates: true,
               });

               created += createdDrugs.count;

               // Process each drug individually within the transaction
               for (const drugData of validDrugs) {
                  // Find the created drug
                  const drug = await tx.drug.findUnique({
                     where: {registrationNo: drugData.registrationNo},
                  });
                  try {

                     if (!drug) {
                        failedRegistrations.push({
                           registrationNo: drugData.registrationNo,
                           error: 'Failed to create base drug record or drug already exists',
                        });
                        continue;
                     }

                     // Process forms
                     let forms: IDrugForm[] = [];
                     if (drugData.forms && drugData.forms.length > 0) {
                        forms = await Promise.all(drugData.forms.map(async (formCode) => {
                           let form = await tx.drugForm.findUnique({
                              where: {code: formCode}
                           });

                           if (!form) {
                              // Create form if it doesn't exist
                              form = await tx.drugForm.create({
                                 data: {
                                    code: formCode,
                                    name: formCode,
                                    description: `Form: ${formCode}`,
                                    category: 'DEFAULT'
                                 }
                              });
                           }
                           return form;
                        }));
                     }

                     // Process category
                     let category: IDrugCategory | null = null;
                     if (drugData.categories) {
                        category = await tx.drugCategory.findUnique({
                           where: {code: drugData.categories}
                        });

                        if (!category) {
                           // Create category if it doesn't exist
                           category = await tx.drugCategory.create({
                              data: {
                                 code: drugData.categories,
                                 name: drugData.categories,
                                 description: `Category: ${drugData.categories}`
                              }
                           });
                        }
                     }

                     // Process manufacturers
                     const manufacturers = await Promise.all(
                        (drugData.manufacturers || []).map(async (manufacturerName) => {
                           let manufacturer = await tx.manufacturer.findFirst({
                              where: {name: manufacturerName}
                           });

                           if (!manufacturer) {
                              // Create manufacturer if it doesn't exist
                              manufacturer = await tx.manufacturer.create({
                                 data: {name: manufacturerName}
                              });
                           }
                           return manufacturer;
                        })
                     );

                     // Track missing relations to provide better error messages
                     const missingRelations: string[] = [];
                     if (drugData.forms && drugData.forms.length > 0 && forms.length === 0) missingRelations.push('forms');
                     if (drugData.categories && !category) missingRelations.push('category');
                     if (!drugData.strength) missingRelations.push('strength');
                     if (drugData.manufacturers && drugData.manufacturers.length > 0 && manufacturers.length === 0) missingRelations.push('manufacturers');

                     if (missingRelations.length > 0) {
                        // If any relations are missing, delete the drug record
                        await tx.drug.delete({
                           where: {id: drug.id}
                        });

                        failedRegistrations.push({
                           registrationNo: drugData.registrationNo,
                           error: `Missing relationships: ${missingRelations.join(', ')}`
                        });
                        continue;
                     }

                     // Create connections within single transaction
                     // 1. Connect forms
                     if (forms.length > 0) {
                        for (const form of forms) {
                           await tx.drugForm.update({
                              where: {id: form.id},
                              data: {drugId: drug.id}
                           });
                        }
                     }

                     // 2. Connect category
                     if (category) {
                        await tx.drugCategory.update({
                           where: {id: category.id},
                           data: {drugId: drug.id}
                        });
                     }

                     // 3. Connect manufacturers
                     if (manufacturers.length > 0) {
                        await tx.drug.update({
                           where: {id: drug.id},
                           data: {
                              manufacturers: {
                                 connect: manufacturers.map(m => ({id: m.id}))
                              }
                           }
                        });
                     }

                     // 4. Create and connect strength
                     if (drugData.strength) {
                        try {
                           const {
                              value,
                              unitId
                           } = await parseStrength(tx as unknown as Prisma.TransactionClient, drugData.strength);

                           // Check if this strength already exists for this drug
                           const existingStrength = await tx.drugStrength.findFirst({
                              where: {
                                 drugId: drug.id,
                                 value: value,
                                 unitId: unitId
                              }
                           });

                           // Only create if it doesn't exist
                           if (!existingStrength) {
                              await tx.drugStrength.create({
                                 data: {
                                    drugId: drug.id,
                                    value: value,
                                    unitId: unitId,
                                    isPrimary: true
                                 }
                              });
                           } else {
                              // Optionally update the existing strength if needed
                              // For example, you might want to set isPrimary to true
                              await tx.drugStrength.update({
                                 where: {id: existingStrength.id},
                                 data: {isPrimary: true}
                              });
                           }
                        } catch (strengthError) {
                           if (strengthError instanceof Error)
                              throw new Error(`Failed to process strength "${drugData.strength}": ${strengthError.message}`);
                        }
                     }

                  } catch (drugError) {
                     // If processing a specific drug fails, try to delete it and continue with the next one
                     try {
                        await tx.drug.delete({
                           where: {id: drug?.id}
                        }).catch(() => {
                           // Ignore delete errors, as the record might not exist
                        });
                     } catch (deleteError) {
                        // If deleting fails, just log it
                        if (deleteError instanceof Error)
                           console.warn(`Failed to rollback drug: ${deleteError.message}`);
                     }

                     failedRegistrations.push({
                        registrationNo: drugData.registrationNo,
                        error: drugError instanceof Error ? drugError.message : 'Unknown error during drug processing'
                     });
                  }
               }
            }, {
               timeout: 60000, // Increased timeout for larger batches
               maxWait: 10000, // Maximum wait time for transaction to start
               isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted // Add isolation level
            });

         } catch (batchError) {
            console.error(`\nError processing batch starting at index ${i}:`, batchError);
            // Add all drugs in the failed batch to failedRegistrations
            batch.forEach((drug) => {
               failedRegistrations.push({
                  registrationNo: drug.registrationNo,
                  error: batchError instanceof Error ? batchError.message : 'Batch processing failed'
               });
            });
         }
      }

      // Clear the loader and display final message
      process.stdout.write('\n'); // Move to a new line after loader
      console.log(`Drug creation process completed: ${created} drugs created, ${failedRegistrations.length} failed.`);

      return {
         count: created,
         failedRegistrations,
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