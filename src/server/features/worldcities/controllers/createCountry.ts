import {Request, Response} from "express";
import {WorldCities} from "@features/worldcities/service";

export async function createCountry(req: Request, res: Response) {
   const service = new WorldCities();
   try {
      // Check if the request body is an array
      if (Array.isArray(req.body)) {
         // Bulk creation for multiple patients
         const countries = await service.createCountries(req.body);
         res.status(201).json(countries);
      } else {
         // Single patient creation
         const country = await service.createCountry({...req.body});
         res.status(201).json(country);
      }
   } catch (error) {
      console.error("Error creating patient:", error);
      res.status(500).json({
         message: "Failed to create patient",
         error
      });
   }
}