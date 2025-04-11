import {Router} from 'express';
import getUsers from './controllers/getUsers';
import getUser from './controllers/getUser';
import {updateUser} from "@features/users/controllers/updateUser";
import {validateUser} from "@features/users/middleware";
import createUser from "@features/users/controllers/createUser";

const router = Router();

router.get('/', getUsers);
router.get('/:id', getUser);
router.patch('/:id', updateUser);
router.post('/', validateUser, createUser);

export const userRoutes = router;
