import {Router} from 'express';
import getPatients from './controllers/getPatients';
// import {validatePatient} from './middleware';

const router = Router();

router.get('/', getPatients);

export const patientRoutes = router;
