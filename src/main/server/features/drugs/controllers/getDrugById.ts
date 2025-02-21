import {Request, Response} from "express";
import {DrugService} from "../service";

export async function getDrugById(req: Request, res: Response) {
  const { id } = req.params;
  const service = new DrugService();
  try {
    const drug = await service.getDrug(id);
    if (drug) {
      return res.status(200).json(drug);
    }
    return res.status(404).json({
      message: "Drug not found",
    });
  } catch (error) {
    console.error("Error fetching drug by ID:", error);
    return res.status(500).json({
      message: "Failed to fetch drug",
    });
  }
}
