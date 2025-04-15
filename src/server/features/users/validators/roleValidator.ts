import {z} from "zod";

export const roleSchema = z.object({
   id: z.number().optional(),
   name: z.string().min(1, {message: 'Role name is required'}),
   description: z.string().optional(),
})