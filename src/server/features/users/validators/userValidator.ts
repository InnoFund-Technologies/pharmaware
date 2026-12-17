import {z} from "zod";

export const userSchema = z.object({
   id: z.number(),
   email: z.string().email(),
   username: z.string().nullish(),
   firstName: z.string().min(1, {message: 'First Name is required'}),
   lastName: z.string().min(1, {message: 'Last Name is required'}),
   password: z.string().min(1, {message: 'Password is required'}),
   roleId: z.number().min(1, {message: 'RoleId is required'}),
   role: z.string().optional(),
})