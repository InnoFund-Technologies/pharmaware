import {z} from "zod"

export const manufacturerSchema = z.object({
   id: z.number().optional(),
   name: z.string().min(1, {message: "Form is required."}),
   description: z.string().optional(),
   contact: z.string().optional(),
   email: z.string().optional(),
   phone: z.string().optional(),
})