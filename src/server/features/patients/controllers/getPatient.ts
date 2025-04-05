import {Request, Response} from "express";
import {PatientFactory} from "@features/patients/services";

export default async function getPatient(req: Request, res: Response) {
   const factory = PatientFactory.getInstance();
   const patientService = factory.getPatientService();

   try {
      const patient = await patientService.getPatient(+req.params.id);
      if (patient) {
         res.status(200).json(patient);
      } else {
         res.status(404).json({message: "No patient found"});
      }
   } catch (error) {
      console.error("Error fetching patient:", error);
      res.status(500).json({
         message: "Failed to fetch patient",
      });
   }
}
