import { z } from "zod"
import { drugSchema } from "./drugMiddleware"

export const drugCategorySchema = z.object({
  code: z.string().min(1, {message: "Code is required."}),
  name: z.string().min(1, {message: "Name is required."}),
  description: z.string().min(1, {message: "Description is required."}),
  drug: drugSchema.optional(),
  drugId: z.number().optional(),
})

export type TDrugCategory = z.infer<typeof drugCategorySchema>