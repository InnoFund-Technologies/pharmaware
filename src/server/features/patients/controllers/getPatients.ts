import {Request, Response} from "express";
import {PatientService} from "../services/patientService";

export default async function getPatients(req: Request, res: Response) {
  const service = new PatientService()
  try {
    const patients = await service.getPatients()
    if (patients) {
      res.status(200).json(patients)
    } else {
      res.status(400).json({
        message: 'Failed to get patients'
      })
    }
  } catch (error) {
    console.error('Error fetching patients:', error);
    res.status(500).json({
      message: 'Failed to fetch comment',
    });
  }
}