import {Request, Response} from "express";
import {PatientService} from "../services/patientService";

export async function createPatient(req: Request, res: Response) {
  const service = new PatientService();
  try {
    // Check if the request body is an array
    if (Array.isArray(req.body)) {
      // Bulk creation for multiple drugs
      const newDrugs = await service.createPatients(req.body);
      res.status(201).json(newDrugs);
    } else {
      // Single drug creation
      const newDrug = await service.createPatient(req.body);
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