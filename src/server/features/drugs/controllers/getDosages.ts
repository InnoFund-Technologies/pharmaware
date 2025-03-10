import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export default async function getDosages(req: Request, res: Response) {

   const service = ServiceFactory.getInstance();
   const dosageService = service.getDosageService();


   try {
      const dosages = await dosageService.getDosages()
      if (dosages) {
         res.status(200).json(dosages)
      } else {
         res.status(400).json({
            message: 'Failed to get dosages'
         })
      }
   } catch (error) {
      console.error('Error fetching dosages:', error);
      res.status(500).json({
         message: 'Failed to fetch dosages',
         error
      });
   }
}