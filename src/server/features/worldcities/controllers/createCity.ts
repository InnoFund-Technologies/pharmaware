import {Request, Response} from "express";
import {WorldCities} from "@features/worldcities/service";

export async function createCity(req: Request, res: Response) {
   const service = new WorldCities();
   try {
      // Check if the request body is an array
      if (Array.isArray(req.body)) {
         // Bulk creation for multiple patients
         const cities = await service.createCities(req.body);
         res.status(201).json(cities);
      } else {
         // Single city creation
         const city = await service.createCity({...req.body});
         res.status(201).json(city);
      }
   } catch (error) {
      console.error("Error creating city:", error);
      res.status(500).json({
         message: "Failed to create city",
         error
      });
   }
}