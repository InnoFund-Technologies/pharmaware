import {Request, Response} from "express";
import {DrugService} from "@features/drugs/service";

export async function getDrugById(req: Request, res: Response) {
  const {id} = req.params;
  const service = new DrugService();
  try {
    const drug = await service.getDrug(+id);
    if (drug) {
      res.status(200).json(drug);
    } else {
      res.status(404).json({
        message: "Drug not found",
      });
    }
  } catch (error) {
    console.error("Error fetching drug by ID:", error);
    res.status(500).json({
      message: "Failed to fetch drug",
      error
    });
  }
}
