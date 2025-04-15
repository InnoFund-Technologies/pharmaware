import {z} from "zod";

export const physicianMiddleware = z.object({
   id: z.number().optional(),
   name: z.string().min(1, {message: "Physician name is required"}),

})