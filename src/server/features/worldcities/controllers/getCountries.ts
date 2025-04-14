import {Request, Response} from "express";
import {WorldCities} from "@features/worldcities/service";

export default async function getCountries(req: Request, res: Response) {
   const service = new WorldCities();
   try {
      const countries = await service.getCountries()
      if (countries) {
         res.status(200).json(countries)
      } else {
         res.status(400).json({
            message: 'Failed to get countries'
         })
      }
   } catch (error) {
      console.error('Error fetching countries:', error);
      res.status(500).json({
         message: 'Failed to fetch countries',
      });
   }
}