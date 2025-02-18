import {Router} from 'express'; 
import { getUsers } from './controllers/getUsers';
import { getUser } from './controllers/getUser';
// import {validateDrug} from './middleware';

const router = Router(); 

router.get('/', getUsers);
router.get('/:id', getUser);

export const userRoutes = router;
