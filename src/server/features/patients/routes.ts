import {Router} from 'express';
import getPatients from './controllers/getPatients';
import getPatient from './controllers/getPatient';
import {createPatient} from "@features/patients/controllers/createPatient";
import {validatePatient} from "@features/patients/middleware/patientMiddleware";
import {deletePatient} from "@features/patients/controllers/deletePatient";
import getPhysicians from "@features/patients/controllers/getPhysicians";
import {authMiddleware} from "@server/middleware/auth";

const router = Router();

router.get('/physicians', getPhysicians);

router.get('/', getPatients);
router.get('/:id', getPatient);
router.post('/', authMiddleware, validatePatient, createPatient);
router.patch('/:id', getPatient);
router.delete('/:id', deletePatient);

export const patientRoutes = router;
