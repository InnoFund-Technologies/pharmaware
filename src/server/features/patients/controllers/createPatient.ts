import {Request, Response} from "express";
import {PatientService} from "../services/patientService";

export async function createPatient(req: Request, res: Response) {
   const service = new PatientService();

   console.log(req.body.addedBy, req.user.id);
   try {
      // if (req.body.addedBy !== req.user.id) {
      //    res.status(401).send({
      //       message: 'You are authorized to perform this action',
      //    })
      // } else {
         // Check if the request body is an array
         if (Array.isArray(req.body)) {
            // Bulk creation for multiple patients
            const newPatients = await service.createPatients(req.body);
            res.status(201).json(newPatients);
         } else {
            // Single patient creation
            const patient = await service.createPatient(req.body);
            res.status(201).json({
               message: 'Patient added successfully.',
               patient
            });
         }
      // }
   } catch (error) {
      console.error("Error creating patient:", error);
      res.status(500).json({
         message: "Failed to create patient",
         error
      });
   }
}