import {Request, Response} from "express";
import {sendWriteError} from "@server/lib/sendWriteError";
import {IPatient} from "@src/types";
import {PatientService} from "../services/patientService";

export async function createPatient(req: Request, res: Response) {
   const service = new PatientService();
   // Taken from the token, so a patient cannot be registered in someone else's name
   const withAuthor = (patient: IPatient) => ({...patient, addedBy: req.user.id});

   try {
      if (Array.isArray(req.body)) {
         const newPatients = await service.createPatients(req.body.map(withAuthor));
         res.status(201).json(newPatients);
      } else {
         const patient = await service.createPatient(withAuthor(req.body));
         res.status(201).json({
            message: 'Patient added successfully.',
            patient
         });
      }
   } catch (error) {
      sendWriteError(res, error, "patient");
   }
}
