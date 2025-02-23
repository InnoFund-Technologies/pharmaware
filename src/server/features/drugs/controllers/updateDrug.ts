import {Request, Response} from "express";
import {DrugService} from "@features/drugs/service";

export async function updateDrug(req: Request, res: Response) {
  const {id} = req.params;
  const service = new DrugService();
  try {
    const updatedDrug = await service.updateDrug(+id, req.body);
    if (updatedDrug) {
      res.status(200).json(updatedDrug);
    } else {
      res.status(404).json({
        message: "Drug not found",
      });
    }
  } catch (error) {
    console.error("Error updating drug:", error);
    res.status(500).json({
      message: "Failed to update drug",
      error
    });
  }
}