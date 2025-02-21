import {Router} from 'express';
import getPatients from './controllers/getPatients';
import getPatient from './controllers/getPatient';
// import {validatePatient} from './middleware';

const router = Router();

router.get('/', getPatients);
router.get('/:id', getPatient);

export const patientRoutes = router;
