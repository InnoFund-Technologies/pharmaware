import {Router} from 'express';
import getPatients from './controllers/getPatients';
import getPatient from './controllers/getPatient';
import {createPatient} from "@server/features/patients/controllers/createPatient";
import {validatePatient} from "@server/features/patients/middleware";

const router = Router();

router.get('/', getPatients);
router.get('/:id', getPatient);
router.post('/', validatePatient, createPatient);
router.put('/:id', getPatient);
router.delete('/:id', getPatient);

export const patientRoutes = router;
