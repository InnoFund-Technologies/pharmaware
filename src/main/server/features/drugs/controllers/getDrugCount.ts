import {Request, Response} from "express";
import {DrugService} from "../service";

export async function getDrugCount(req: Request, res: Response) {
  const service = new DrugService();
  try {
    const count = await service.getDrugCount();
    res.status(200).json({count});
  } catch (error) {
    console.error("Error fetching drug count:", error);
    res.status(500).json({
      message: "Failed to fetch drug count",
      error
    });
  }
}