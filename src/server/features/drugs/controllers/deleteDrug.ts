import {Request, Response} from "express";
import {DrugService} from "@features/drugs/service";

export async function deleteDrug(req: Request, res: Response) {
  const {id} = req.params;
  const service = new DrugService();
  try {
    await service.deleteDosage(+id);
    res.status(204).send(); // No content
  } catch (error) {
    console.error("Error deleting drug:", error);
    res.status(500).json({
      message: "Failed to delete drug",
      error
    });
  }
}