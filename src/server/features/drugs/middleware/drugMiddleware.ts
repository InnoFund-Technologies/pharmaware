import { z } from "zod";

// Schema for a single drug
export const drugSchema = z.object({
    tradeName: z.string().min(1, { message: "Trade name is required and cannot be empty." }),
    genericName: z.string().min(1, { message: "Generic name is required and cannot be empty." }),
    registrationNo: z.string().min(1, { message: "Registration number is required and cannot be empty." }),
    qrCode: z.string().optional(),
    dateRegistered: z.string().datetime({ message: "Date registered must be a valid ISO 8601 date string." }),
    expiryDate: z.string().datetime({ message: "Expiry date must be a valid ISO 8601 date string." }),
    form: z.array(z.string()).min(1, { message: "Form is required and cannot be empty." }),
    categoriesForDistribution: z.string().min(1, { message: "Category is required and cannot be empty." }),
    strength: z.string().min(1, { message: "Strength is required and cannot be empty." }),
    manufacturers: z.array(z.string()).min(1, { message: "Manufacturer is required and cannot be empty." }),
    applicantName: z.string().min(1, { message: "Applicant name is required and cannot be empty." }),
    principalName: z.string().min(1, { message: "Principal name is required and cannot be empty." }),
    dosages: z.array(z.number()).optional(),
});




export type TDrug = z.infer<typeof drugSchema>