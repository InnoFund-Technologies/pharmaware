import {Request, Response} from "express";
import {sendWriteError} from "@server/lib/sendWriteError";
import {PatientFactory} from "@features/patients/services";

export async function updatePatient(req: Request, res: Response) {
   const patientService = PatientFactory.getInstance().getPatientService();

   try {
      const patient = await patientService.updatePatient(+req.params.id, req.body);
      res.status(200).json(patient);
   } catch (error) {
      sendWriteError(res, error, "patient");
   }
}
