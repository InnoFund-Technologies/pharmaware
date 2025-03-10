import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export default async function getManufacturers(_req: Request, res: Response) {
   const service = ServiceFactory.getInstance();
   const manufacturerService = service.getManufacturerService();

   try {
      const manufacturers = await manufacturerService.getManufacturers()
      if (manufacturers) {
         res.status(200).json(manufacturers)
      } else {
         res.status(400).json({
            message: 'Failed to get manufacturers'
         })
      }
   } catch (error) {
      console.error('Error fetching manufacturers:', error);
      res.status(500).json({
         message: 'Failed to fetch manufacturers',
         error
      });
   }
}