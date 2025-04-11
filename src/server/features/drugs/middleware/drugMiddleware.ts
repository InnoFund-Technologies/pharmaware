import {z} from "zod";

// Schema for a single drug
export const drugCreateSchema = z.object({
   tradeName: z.string().min(1, {message: "Trade name is required and cannot be empty."}),
   genericName: z.string().min(1, {message: "Generic name is required and cannot be empty."}),
   registrationNo: z.string().min(1, {message: "Registration number is required and cannot be empty."}),
   qrCode: z.string().optional(),
   quantity: z.number().optional(),
   negativeDispense: z.boolean().optional(),
   hasPrePacks: z.boolean().optional(),
   isActive: z.boolean().optional(),
   dateRegistered: z.string().datetime({message: "Date registered must be a valid ISO 8601 date string."}),
   expiryDate: z.string().datetime({message: "Expiry date must be a valid ISO 8601 date string."}),
   forms: z.array(z.string()).min(1, {message: "Form is required and cannot be empty."}),
   category: z.string().min(1, {message: "Category is required and cannot be empty."}),
   strength: z.string().min(1, {message: "Strength is required and cannot be empty."}),
   manufacturers: z.array(z.string()).min(1, {message: "Manufacturer is required and cannot be empty."}),
   applicantName: z.string().min(1, {message: "Applicant name is required and cannot be empty."}),
   principalName: z.string().min(1, {message: "Principal name is required and cannot be empty."}),
   dosages: z.array(z.string()).optional(),
   strengths: z.array(z.object({
      value: z.number().min(1, {message: "Strength value is required and cannot be empty."}),
      unitId: z.number().min(1, {message: "Strength unit Id is required and cannot be empty."}),
      isPrimary: z.boolean().optional(),
      description: z.string().optional(),
   })).optional(),
   formIds: z.array(z.number()).optional(),
   manufacturerIds: z.array(z.number()).optional(),
});

export const drugUpdateSchema = z.object({
   tradeName: z.string().optional(),
   genericName: z.string().optional(),
   registrationNo: z.string().optional(),
   qrCode: z.string().optional(),
   quantity: z.number().optional(),
   negativeDispense: z.boolean().optional(),
   hasPrePacks: z.boolean().optional(),
   dateRegistered: z.string().datetime().optional(),
   expiryDate: z.string().datetime().optional(),
   forms: z.array(z.string()).optional(),
   categoryId: z.number().optional(),
   strength: z.string().optional(),
   manufacturers: z.array(z.number()).optional(),
   applicantName: z.string().optional(),
   isActive: z.boolean().optional(),
   principalName: z.string().optional(),
   dosages: z.array(z.string()).optional(),
   strengths: z.array(z.object({
      value: z.number().optional(),
      unitId: z.number().optional(),
      isPrimary: z.boolean().optional(),
      description: z.string().optional(),
   })).optional(),
   formIds: z.array(z.number()).optional(),
   manufacturerIds: z.array(z.number()).optional(),
});


export type TCreateDrug = z.infer<typeof drugCreateSchema>;

export type TUpdateDrug = z.infer<typeof drugUpdateSchema>;