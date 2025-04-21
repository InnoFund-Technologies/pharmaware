import {Prisma} from '@prisma/client';
import {Request, Response} from 'express';
import {PatientService} from '../services/patientService';

// Assume PatientService is injected or a singleton
const patientService = new PatientService();

export default async function getPatients(req: Request, res: Response): Promise<void> {
   const {query, limit = '10', page = '1'} = req.query;

   // Validate query parameters
   const parsedLimit = Number(limit);
   const parsedPage = Number(page);
   if (isNaN(parsedLimit) || parsedLimit < 1) {
      res.status(400).json({message: 'Invalid limit parameter'});
      return;
   }
   if (isNaN(parsedPage) || parsedPage < 1) {
      res.status(400).json({message: 'Invalid page parameter'});
      return;
   }

   // Calculate skip for pagination
   const take = Math.min(parsedLimit, 100);
   const skip = (parsedPage - 1) * take;

   // Construct Prisma search parameters
   const searchParams: Prisma.PatientFindManyArgs = {
      take,
      skip,
      orderBy: {name: 'asc'},
   };

   if (query) {
      searchParams.where = {
         OR: [
            {name: {contains: String(query), mode: 'insensitive'}},
            {email: {contains: String(query), mode: 'insensitive'}},
            {mobile: {contains: String(query), mode: 'insensitive'}},
            {medicalRecord: {medicalAidNumber: {contains: String(query), mode: 'insensitive'}},}
         ],
      };
   }

   try {
      const patients = await patientService.getPatients(searchParams);
      res.status(200).json(patients);
   } catch (error) {
      console.error('Error fetching patients:', error);
      res.status(500).json({
         message: 'Failed to fetch patients',
      });
   }
}