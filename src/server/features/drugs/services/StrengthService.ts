import prisma from "@server/lib/prisma"; 
import { TUnit } from "../middleware/strengthMiddleware";

export class StrengthService {
   // Fetch units by name
   async getUnitsByName(names: string[]) {
      return prisma.unit.findMany({
         where: {
            name: {
               in: names,
               mode: "insensitive",
            },
         },
      });
   }

   // Create units in the database
   async createUnits(units: TUnit[]) {
      return prisma.unit.createMany({
         data: units,
         skipDuplicates: true,
      });
   }

   // Extract unit from a single strength string
   private extractUnitFromStrength(strength: string): string | null {
      const match = strength.match(/[a-zA-Z/%]+/); // Extract unit part (e.g., "mg", "mcg", "%")
      return match ? match[0] : null; // Return null if no unit is found
   }

   // Get units from an array of strength strings
   async getUnits(strengths: string[]) {
      try {
         const unitNames = strengths
           .map((strength) => this.extractUnitFromStrength(strength))
           .filter((unit): unit is string => unit !== null); // Filter out null values

         // Query the Unit table for matching units
         return await prisma.unit.findMany({
            where: {
               name: {
                  in: unitNames, // Match unit names from the strengths array
                  mode: "insensitive", // Case-insensitive search
               },
            },
         });
      } catch (error) {
         console.error("Error fetching units:", error);
         throw new Error("Failed to fetch units");
      }
   }

   // Create a single DrugStrength record
   async createStrengths(drugId: number, strengths: string[]) {
    // Parse strength data
    const strengthData = strengths.map((strengthStr) => {
      const [value, unit] = strengthStr.split(' ');
      return { value: parseFloat(value), unit };
    });
    
    // Return a Promise that resolves when all operations complete
    return Promise.all(strengthData.map(async ({ value, unit }) => {
      const unitRecord = await prisma.unit.findUnique({ where: { name: unit } });
      if (unitRecord) {
        return prisma.drugStrength.create({
          data: {
            drugId,
            value,
            unitId: unitRecord.id,
            isPrimary: false,
          },
        });
      }
    }));
  }

   // Connect strengths to a drug
   async connectStrengthsToDrug(drugId: number, strengths: string[]) {
      if (!strengths || strengths.length === 0) return null;

      // Extract unit names and values from strengths
      const strengthData = strengths
        .map((strength) => {
           const unit = this.extractUnitFromStrength(strength);
           const value = parseFloat(strength); // Extract numeric value
           return { unit, value };
        })
        .filter((data): data is { unit: string; value: number } => data.unit !== null && !isNaN(data.value)); // Filter out invalid entries

      // Find or create units
      const units = await prisma.unit.findMany({
         where: {
            name: {
               in: strengthData.map((data) => data.unit),
               mode: "insensitive",
            },
         },
      });

      // Validate that all units exist
      const missingUnits = strengthData
        .map((data) => data.unit)
        .filter((unit) => !units.some((u) => u.name.toLowerCase() === unit.toLowerCase()));

      if (missingUnits.length > 0) {
         throw new Error(`The following units are missing: ${missingUnits.join(", ")}`);
      }

      // Create DrugStrength records
      await prisma.drugStrength.createMany({
         data: strengthData.map((data) => ({
            drugId,
            value: data.value,
            unitId: units?.find((unit) => unit.name.toLowerCase() === data.unit.toLowerCase())!.id, // Safe to use ! because missing units are already validated
            isPrimary: false, // Set to true for the first strength if needed
         })),
         skipDuplicates: true,
      });
   }
}