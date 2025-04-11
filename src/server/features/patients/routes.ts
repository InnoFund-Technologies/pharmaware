import {Router} from 'express';
import getPatients from './controllers/getPatients';
import getPatient from './controllers/getPatient';
import {createPatient} from "@features/patients/controllers/createPatient";
import {validatePatient} from "@features/patients/middleware/middleware";
import {deletePatient} from "@features/patients/controllers/deletePatient";

const router = Router();

router.get('/', getPatients);
router.get('/:id', getPatient);
router.post('/', validatePatient, createPatient);
router.patch('/:id', getPatient);
router.delete('/:id', deletePatient);

export const patientRoutes = router;
