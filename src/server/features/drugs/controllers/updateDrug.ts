import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export async function updateDrug(req: Request, res: Response) {
  const {id} = req.params;

  const service = ServiceFactory.getInstance()
  const drugService = service.getDrugService();

  try {
    const updatedDrug = await drugService.updateDrug(+id, req.body);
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