import { z } from "zod"
import { drugCreateSchema } from "./drugMiddleware"

const drugCategorySchema = z.object({
    code: z.string().min(1, { message: "Code is required." }),
    name: z.string().min(1, { message: "Name is required." }),
    description: z.string().min(1, { message: "Description is required." }),
    drug: drugCreateSchema.optional(),
    drugId: z.number().optional(),
})

export type TDrugCategory = z.infer<typeof drugCategorySchema>

const unitSchema = z.object({
    name: z.string().min(1, { message: "Unit name is required." })
        .refine((val) => /^[a-zA-Z0-9\/\-]+$/.test(val), {
            message: "Unit name can only contain letters, numbers, slashes, or hyphens.",
        }),
});

export type TUnit = z.infer<typeof unitSchema>;