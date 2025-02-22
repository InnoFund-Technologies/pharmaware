import {Request, Response} from "express";
import {DosageService} from "../service";

export async function createDosage(req: Request, res: Response) {
  const service = new DosageService();
  try {
    // Check if the request body is an array
    if (Array.isArray(req.body)) {
      // Bulk creation for multiple drugs
      const newDosages = await service.createDosages(req.body);
      res.status(201).json(newDosages);
    } else {
      // Single drug creation
      const newDrug = await service.createDosage(req.body);
      res.status(201).json(newDrug);
    }
  } catch (error) {
    console.error("Error creating drug:", error);
    res.status(500).json({
      message: "Failed to create drug",
      error
    });
  }
}