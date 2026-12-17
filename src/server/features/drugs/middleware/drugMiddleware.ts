import {z} from "zod";

const requiredText = (message: string) => z.string({required_error: message}).trim().min(1, {message});
const idList = (message: string) => z.array(z.number().int().positive(), {required_error: message}).min(1, {message});

const drugStrengthSchema = z.object({
   value: z.number().positive({message: "Strength must be more than zero."}),
   unitId: z.number().int().positive({message: "Strength unit is required."}),
   isPrimary: z.boolean().optional(),
   description: z.string().optional(),
});

// Schema for a single drug. Related records are referred to by id, as in an update.
export const drugCreateSchema = z.object({
   tradeName: requiredText("Trade name is required."),
   genericName: requiredText("Generic name is required."),
   registrationNo: requiredText("Registration number is required."),
   qrCode: z.string().optional(),
   quantity: z.number().optional(),
   negativeDispense: z.boolean().optional(),
   hasPrePacks: z.boolean().optional(),
   dateRegistered: z.string({required_error: "Date registered is required."}).datetime({message: "Date registered must be a valid date."}),
   expiryDate: z.string({required_error: "Expiry date is required."}).datetime({message: "Expiry date must be a valid date."}),
   categoryId: z.number({required_error: "Category is required."}).int().positive(),
   forms: idList("Form is required."),
   manufacturers: idList("Manufacturer is required."),
   strengths: z.array(drugStrengthSchema, {required_error: "Add at least one strength."}).min(1, {message: "Add at least one strength."}),
   applicantName: requiredText("Applicant name is required."),
   principalName: requiredText("Principal name is required."),
});

// Schema for the sample data, which refers to related records by name
const drugSeedSchema = z.object({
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
   forms: z.array(z.number()).optional(),
   categoryId: z.number().optional(),
   manufacturers: z.array(z.number()).optional(),
   applicantName: z.string().optional(),
   isActive: z.boolean().optional(),
   principalName: z.string().optional(),
   dosages: z.array(z.string()).optional(),
   strength: z.array(z.object({
      value: z.number().optional(),
      unitId: z.number().optional(),
      isPrimary: z.boolean().optional(),
      description: z.string().optional(),
   })).optional(),
   manufacturerIds: z.array(z.number()).optional(),
});


export type TCreateDrug = z.infer<typeof drugCreateSchema>;
export type TSeedDrug = z.infer<typeof drugSeedSchema>;

export type TUpdateDrug = z.infer<typeof drugUpdateSchema>;