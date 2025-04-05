import {Request, Response} from "express";
import {PatientFactory} from "@features/patients/services";

export async function deletePatient(req: Request, res: Response) {
   const {id} = req.params;

   const service = PatientFactory.getInstance()
   const patientService = service.getPatientService();

   try {
      await patientService.deletePatient(+id);
      res.status(204).send();
   } catch (error) {
      console.error("Error deleting patient:", error);
      res.status(500).json({
         message: "Failed to delete patient",
         error
      });
   }
}