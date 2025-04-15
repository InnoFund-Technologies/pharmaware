import { z } from "zod"

export const drugDosageSchema = z.object({
  id: z.number().optional(),
  code: z.string().min(1, {message: "Code is required."}),
  instruction: z.string().min(1, {message: "Instruction is required."}),
})