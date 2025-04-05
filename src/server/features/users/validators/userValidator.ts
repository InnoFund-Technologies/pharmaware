import {z} from "zod";

const userSchema = z.object({
   id: z.number().optional(),
   email: z.string().email(),
   firstName: z.string().min(1, {message: 'First Name is required'}),
   lastName: z.string().min(1, {message: 'Last Name is required'}),
   password: z.string().min(1, {message: 'Password is required'}),
   roleId: z.number().min(1, {message: 'RoleId is required'}),
   role: z.string().optional(),
})

export type TUser = z.infer<typeof userSchema>