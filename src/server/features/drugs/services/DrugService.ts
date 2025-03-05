import prisma from "@server/lib/prisma";
import {TDrug} from "@features/drugs/middleware/drugMiddleware";
import {DosageService} from "./DosageService";
import {DrugFormService} from "./DrugFormService";
import {DrugCategoryService} from "./DrugCategoryService";
import {ManufacturerService} from "./ManufacturerService";
import {StrengthService} from "./StrengthService";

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
        return prisma.drug.findMany({});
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
        try {
            // Validate the drug data
            const validationErrors = this.validateDrugBatch([drug]);
            if (validationErrors.length > 0) {
                throw new Error(`Validation failed: ${validationErrors.join(', ')}`);
            }

            return await prisma.$transaction(async (tx) => {
                // Create the base drug record
                const {
                    form,
                    categoriesForDistribution,
                    manufacturers,
                    strength,
                    dosages,
                    ...drugData
                } = drug;

                const createdDrug = await tx.drug.create({
                    data: {
                        ...drugData,
                        dateRegistered: drugData.dateRegistered ? new Date(drugData.dateRegistered) : new Date(),
                        expiryDate: drugData.expiryDate ? new Date(drugData.expiryDate) : new Date(),
                    }
                });

                if (!createdDrug) {
                    throw new Error('Failed to create base drug record');
                }

                // Get related records
                const [forms, category, manufacturerRecords] = await Promise.all([
                    // Only try to get forms if the array is not empty
                    form && form.length > 0
                        ? this.formService.getFormsByCode(form).catch(() => [])
                        : Promise.resolve([]),
                    this.categoryService.getCategory({code: categoriesForDistribution}).catch(() => null),
                    this.manufacturerService.getManufacturersByName(manufacturers).catch(() => []),
                ]);

                // Check for missing relationships
                const missingRelations: string[] = [];
                if (form && form.length > 0 && !forms.length) missingRelations.push('forms');
                if (!category) missingRelations.push('category');
                if (!strength || !strength.length) missingRelations.push('strength');
                if (!manufacturerRecords.length) missingRelations.push('manufacturers');

                if (missingRelations.length > 0) {
                    // Roll back by deleting the drug
                    await tx.drug.delete({where: {id: createdDrug.id}});
                    throw new Error(`Missing relationships: ${missingRelations.join(', ')}`);
                }

                // Create relationship connections
                await Promise.all([
                    // Connect forms - only if forms exist
                    forms.length > 0
                        ? this.formService.connectFormsToDrug(createdDrug.id, forms.map(f => f.id))
                        : Promise.resolve(null),

                    // Connect category
                    this.categoryService.connectCategoryToDrug(createdDrug.id, category?.id),

                    // Connect manufacturers
                    this.manufacturerService.connectManufacturersToDrug(
                        createdDrug.id,
                        manufacturerRecords.map(m => m.id)
                    ),

                    // Connect strength
                    this.strengthService.createStrengths(createdDrug.id, [strength])
                ]);

                // Connect dosages if provided
                if (dosages && dosages.length > 0) {
                    await this.dosageService.connectDosagesToDrug(createdDrug.id, dosages);
                }

                // Return the created drug with all relationships
                return tx.drug.findUnique({
                    where: {id: createdDrug.id},
                    include: {
                        forms: true,
                        categories: true,
                        manufacturers: true,
                        strength: {
                            include: {
                                unit: true
                            }
                        },
                        dosages: {
                            include: {
                                dosage: true
                            }
                        }
                    }
                });
            }, {
                timeout: 30000, // 30 second timeout
            });
        } catch (error) {
            console.error('Error creating drug:', error);
            throw error;
        }
    }

    // Update an existing drug
    async updateDrug(id: number, drug: Partial<TDrug>) {
        try {
            // Ensure the drug exists
            const existingDrug = await prisma.drug.findUnique({
                where: {id},
                include: {
                    forms: true,
                    categories: true,
                    manufacturers: true,
                    strength: true
                }
            });

            if (!existingDrug) {
                throw new Error(`Drug with ID ${id} not found`);
            }

            return await prisma.$transaction(async (tx) => {
                // Extract relationship fields
                const {
                    form,
                    categoriesForDistribution,
                    manufacturers,
                    strength,
                    dosages,
                    ...drugData
                } = drug;

                // Update base drug data if provided
                if (Object.keys(drugData).length > 0) {
                    await tx.drug.update({
                        where: {id},
                        data: {
                            ...drugData,
                            dateRegistered: drugData.dateRegistered ? new Date(drugData.dateRegistered) : undefined,
                            expiryDate: drugData.expiryDate ? new Date(drugData.expiryDate) : undefined,
                        }
                    });
                }

                // Update relationships
                const relationshipPromises: any[] = [];

                // Update forms if provided
                if (form && form.length > 0) {
                    const forms = await this.formService.getFormsByCode(form);

                    // Disconnect existing forms and connect new ones
                    relationshipPromises.push(
                        tx.drug.update({
                            where: {id},
                            data: {
                                forms: {
                                    disconnect: existingDrug.forms.map(f => ({id: f.id})),
                                    connect: forms.map(f => ({id: f.id}))
                                }
                            }
                        })
                    );
                }

                // Update category if provided
                if (categoriesForDistribution) {
                    const category = await this.categoryService.getCategory({code: categoriesForDistribution});

                    if (category) {
                        relationshipPromises.push(
                            tx.drug.update({
                                where: {id},
                                data: {
                                    categories: {
                                        disconnect: existingDrug.categories.map(c => ({id: c.id})),
                                        connect: {id: category.id}
                                    }
                                }
                            })
                        );
                    }
                }

                // Update manufacturers if provided
                if (manufacturers && manufacturers.length > 0) {
                    const manufacturerRecords = await this.manufacturerService.getManufacturersByName(manufacturers);

                    relationshipPromises.push(
                        tx.drug.update({
                            where: {id},
                            data: {
                                manufacturers: {
                                    disconnect: existingDrug.manufacturers.map(m => ({id: m.id})),
                                    connect: manufacturerRecords.map(m => ({id: m.id}))
                                }
                            }
                        })
                    );
                }

                // Update strengths if provided
                if (strength && strength.length > 0) {
                    // Delete existing strengths
                    await tx.drugStrength.deleteMany({
                        where: {drugId: id}
                    });

                    // Create new strengths
                    relationshipPromises.push(
                        this.strengthService.createStrengths(id, [strength])
                    );
                }

                // Update dosages if provided
                if (dosages && dosages.length > 0) {
                    // Delete existing drug dosage relationships
                    await tx.drugDosage.deleteMany({
                        where: {drugId: id}
                    });

                    relationshipPromises.push(
                        this.dosageService.connectDosagesToDrug(id, dosages)
                    );
                }

                // Execute all relationship updates in parallel
                if (relationshipPromises.length > 0) {
                    await Promise.all(relationshipPromises);
                }

                // Return the updated drug with all relationships
                return tx.drug.findUnique({
                    where: {id},
                    include: {
                        forms: true,
                        categories: true,
                        manufacturers: true,
                        strength: {
                            include: {
                                unit: true
                            }
                        },
                        dosages: {
                            include: {
                                dosage: true
                            }
                        }
                    }
                });
            }, {
                timeout: 30000, // 30 second timeout
            });
        } catch (error) {
            console.error('Error updating drug:', error);
            throw error;
        }
    }

    // Helper to check strength format
    private isValidStrengthFormat(strength: string): boolean {
        // Check for numeric value followed by unit (e.g. "125 mg" or "99.5% v/v")
        return /^\d+(\.\d+)?\s*[a-zA-Z/%]+(\s+[a-zA-Z/%]+)*$/.test(strength);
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
                // Pre-validate the batch before starting transaction
                const invalidDrugs = this.validateDrugBatch(batch);

                // Add invalid drugs to failedRegistrations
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
                                form: _,
                                categoriesForDistribution: __,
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

                    // Process each drug's relationships individually
                    await Promise.all(
                        validDrugs.map(async (drugData) => {
                            try {
                                // Find the created drug
                                const drug = await tx.drug.findUnique({
                                    where: {registrationNo: drugData.registrationNo},
                                });

                                if (!drug) {
                                    failedRegistrations.push({
                                        registrationNo: drugData.registrationNo,
                                        error: 'Failed to create base drug record',
                                    });
                                    return;
                                }

                                // Get related records
                                const [forms, category, manufacturers] = await Promise.all([
                                    // Only try to get forms if the array is not empty
                                    drugData.form && drugData.form.length > 0
                                        ? this.formService.getFormsByCode(drugData.form).catch(() => [])
                                        : Promise.resolve([]),
                                    this.categoryService.getCategory({code: drugData.categoriesForDistribution}).catch(() => null),
                                    this.manufacturerService.getManufacturersByName(drugData.manufacturers).catch(() => []),
                                ]);

                                // Track missing relationships
                                const missingRelations: string[] = [];
                                // Only check for forms if the drug has form data
                                if (drugData.form && drugData.form.length > 0 && !forms.length) missingRelations.push('forms');
                                if (!category) missingRelations.push('category');
                                if (!drugData.strength || !drugData.strength.length) missingRelations.push('strength');
                                if (!manufacturers.length) missingRelations.push('manufacturers');

                                if (missingRelations.length > 0) {
                                    failedRegistrations.push({
                                        registrationNo: drugData.registrationNo,
                                        error: `Missing relationships: ${missingRelations.join(', ')}`,
                                    });

                                    // Rollback this drug - delete the base record if relationships are missing
                                    await tx.drug.delete({
                                        where: {id: drug.id}
                                    }).catch(e => console.warn(`Failed to rollback drug ${drug.id}: ${e.message}`));

                                    return;
                                }

                                // Create relationship connections
                                await Promise.all([
                                    // Connect forms - only if forms exist
                                    forms.length > 0
                                        ? this.formService.connectFormsToDrug(drug.id, forms.map((f) => f.id))
                                        : Promise.resolve(null),

                                    // Connect category
                                    this.categoryService.connectCategoryToDrug(drug.id, category?.id),

                                    // Connect manufacturers
                                    this.manufacturerService.connectManufacturersToDrug(drug.id, manufacturers.map((m) => m.id)),

                                    // Connect strength with fixed implementation
                                    this.createAndConnectStrengths(tx, drug.id, [drugData.strength])
                                ]).catch((error) => {
                                    failedRegistrations.push({
                                        registrationNo: drugData.registrationNo,
                                        error: `Failed to create relationships: ${error.message}`,
                                    });

                                    // Attempt to roll back this specific drug record if relationship creation fails
                                    tx.drug.delete({
                                        where: {id: drug.id}
                                    }).catch(e => console.warn(`Failed to rollback drug ${drug.id}: ${e.message}`));
                                });
                            } catch (error) {
                                failedRegistrations.push({
                                    registrationNo: drugData.registrationNo,
                                    error: error instanceof Error ? error.message : 'Unknown error during processing',
                                });
                            }
                        }),
                    );
                }, {
                    timeout: 30000,
                });

                // Update loader after each batch
                showLoader(Math.min(i + BATCH_SIZE, drugs.length), drugs.length);
            } catch (error) {
                console.error(`\nError processing batch starting at index ${i}:`, error);
                // Add all drugs in the failed batch to failedRegistrations
                batch.forEach((drug) => {
                    failedRegistrations.push({
                        registrationNo: drug.registrationNo,
                        error: error instanceof Error ? error.message : 'Batch processing failed',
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
            failedRegistrations,
        };
    }

    // New helper methods:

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

            // Validate strength format if present
            if (drug.strength && drug.strength.length > 0) {
                for (const str of drug.strength) {
                    if (!this.isValidStrengthFormat(str)) {
                        errors.push(`Invalid strength format: ${str}`);
                        break;
                    }
                }
            } else {
                errors.push('Missing strength data');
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
    private async createAndConnectStrengths(tx: any, drugId: number, strengths: string[]): Promise<void> {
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