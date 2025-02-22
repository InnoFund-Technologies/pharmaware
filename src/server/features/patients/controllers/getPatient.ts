import { Request, Response } from "express";
import { PatientService } from "../service";

export default async function getPatient(req: Request, res: Response) {
  const service = new PatientService();
  try {
    const user = await service.getPatient(+req.user.id);
    if (user) {
      res.status(200).json(user);
    }
    res.status(400).json({
      message: "Failed to get user",
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({
      message: "Failed to fetch user",
    });
  }
}
