import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export default async function getUnits(_req: Request, res: Response) {
   const service = ServiceFactory.getInstance();
   const strengthService = service.getStrengthService();

   try {
      const units = await strengthService.getUnits()
      if (units) {
         res.status(200).json(units)
      } else {
         res.status(400).json({
            message: 'Failed to get units'
         })
      }
   } catch (error) {
      console.error('Error fetching units:', error);
      res.status(500).json({
         message: 'Failed to fetch units',
         error
      });
   }
}