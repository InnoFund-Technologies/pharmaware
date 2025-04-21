import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";
import {Prisma} from "@src/prisma/client";

export async function createDrug(req: Request, res: Response) {
   const service = ServiceFactory.getInstance()
   const drugService = service.getDrugService();
   console.log('creating drug')
   try {
      // Check if the request body is an array
      if (Array.isArray(req.body)) {
         // Bulk creation for multiple drugs
         const newDrugs = await drugService.createDrugs(req.body);
         res.status(201).json(newDrugs);
      } else {
         // Single drug creation
         const newDrug = await drugService.createDrug(req.body);
         res.status(201).json(newDrug);
      }
   } catch (error) {
      console.error("Error creating drug:", error);
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
         // Handle unique constraint violation
         res.status(409).json({
            message: "A drug with the same registration number already exists.",
         });
      } else {
         // Handle other errors
         res.status(500).json({
            message: "Failed to create drug",
            error
         });
      }
   }
}