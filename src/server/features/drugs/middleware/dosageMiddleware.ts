import { z } from "zod"

export const drugDosageSchema = z.object({
  code: z.string().min(1, {message: "Code is required."}),
  instruction: z.string().min(1, {message: "Instruction is required."}),
})

export type TDosageForm = z.infer<typeof drugDosageSchema>