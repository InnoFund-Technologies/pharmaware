import {Request, Response} from "express";
import {DrugService} from "@features/drugs/service";

export async function createDrug(req: Request, res: Response) {
  const service = new DrugService();
  try {
    // Check if the request body is an array
    if (Array.isArray(req.body)) {
      // Bulk creation for multiple drugs
      const newDrugs = await service.createDrugs(req.body);
      res.status(201).json(newDrugs);
    } else {
      // Single drug creation
      const newDrug = await service.createDrug(req.body);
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