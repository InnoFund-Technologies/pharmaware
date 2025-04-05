import {z} from "zod";

const roleSchema = z.object({
   id: z.number().optional(),
   name: z.string().min(1, {message: 'Role name is required'}),
   description: z.string().optional(),
})

export type TRole = z.infer<typeof roleSchema>