import {Router} from 'express'; 
import { getDrugs } from './controllers/getDrugs';
// import {validateDrug} from './middleware';

const router = Router(); 

router.get('/', getDrugs); 

export const drugRoutes = router;
