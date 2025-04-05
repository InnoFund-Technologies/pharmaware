import {z} from "zod";

const physicianMiddleware = z.object({
   id: z.number().optional(),
   name: z.string().min(1, {message: "Physician name is required"}),

})

export type TPhysician = z.infer<typeof physicianMiddleware>