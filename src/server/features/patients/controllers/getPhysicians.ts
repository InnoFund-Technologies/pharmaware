import {Request, Response} from "express";
import {PhysicianService} from "@features/patients/services/physicianService";

export default async function getPhysicians(req: Request, res: Response) {
   const service = new PhysicianService()
   try {
      const physicians = await service.getPhysicians()
      if (physicians) {
         res.status(200).json(physicians)
      } else {
         res.status(400).json({
            message: 'Failed to get physicians'
         })
      }
   } catch (error) {
      console.error('Error fetching physicians:', error);
      res.status(500).json({
         message: 'Failed to fetch comment',
      });
   }
}