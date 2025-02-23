import {Request, Response} from "express";
import {DrugService} from "@features/drugs/service";

export async function updateDosage(req: Request, res: Response) {
  const {id} = req.params;
  const service = new DrugService();
  try {
    const updatedDosage = await service.updateDosage(+id, req.body);
    if (updatedDosage) {
      res.status(200).json(updatedDosage);
    } else {
      res.status(404).json({
        message: "Dosage not found",
      });
    }
  } catch (error) {
    console.error("Error updating dosage:", error);
    res.status(500).json({
      message: "Failed to update dosage",
      error
    });
  }
}