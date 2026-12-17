import {Router} from 'express';
import getPatients from './controllers/getPatients';
import getPatient from './controllers/getPatient';
import {createPatient} from "@features/patients/controllers/createPatient";
import {validatePatient, validatePatientUpdate} from "@features/patients/middleware/patientMiddleware";
import {deletePatient} from "@features/patients/controllers/deletePatient";
import getPhysicians from "@features/patients/controllers/getPhysicians";
import {updatePatient} from "@features/patients/controllers/updatePatient";
import {requireRole} from "@server/middleware/auth";

const router = Router();

const canEditPatients = requireRole('Pharmacist', 'Technician', 'Manager', 'Admin');
const canDeletePatients = requireRole('Pharmacist', 'Manager', 'Admin');

router.get('/physicians', getPhysicians);

router.get('/', getPatients);
router.get('/:id', getPatient);
router.post('/', canEditPatients, validatePatient, createPatient);
router.patch('/:id', canEditPatients, validatePatientUpdate, updatePatient);
router.delete('/:id', canDeletePatients, deletePatient);

export const patientRoutes = router;
