import {Request, Response} from "express";
import {DrugService} from "@features/drugs/service";

export async function createDosage(req: Request, res: Response) {
  const service = new DrugService();
  try {
    // Check if the request body is an array
    if (Array.isArray(req.body)) {
      // Bulk creation for multiple drugs
      const newDosages = await service.createDosages(req.body);
      res.status(201).json(newDosages);
    } else {
      // Single drug creation
      const newDosage = await service.createDosage(req.body);
      res.status(201).json(newDosage);
    }
  } catch (error) {
    console.error("Error creating dosage:", error);
    res.status(500).json({
      message: "Failed to create dosage",
      error
    });
  }
}