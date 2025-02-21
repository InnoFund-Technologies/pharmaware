import {Request, Response} from "express";
import {DrugService} from "../service";

export async function createDrug(req: Request, res: Response) {
  const service = new DrugService();
  try {
    const newDrug = await service.createDrug(req.body);
    res.status(201).json(newDrug);
  } catch (error) {
    console.error("Error creating drug:", error);
    res.status(500).json({
      message: "Failed to create drug",
      error
    });
  }
}