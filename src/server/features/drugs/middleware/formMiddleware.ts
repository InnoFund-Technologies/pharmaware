import { z } from "zod"
import { drugSchema } from "./drugMiddleware"

export const drugFormSchema = z.object({
  code: z.string().min(1, {message: "Code is required."}),
  name: z.string().min(1, {message: "Form is required."}),
  category: z.string().min(1, {message: "Category is required."}),
  description: z.string().min(1, {message: "Description is required."}),
  drug: drugSchema.optional(),
  drugId: z.number().optional(),
})

export type TDrugForm = z.infer<typeof drugFormSchema>