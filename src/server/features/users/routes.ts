import {Router} from 'express';
import getUsers from './controllers/getUsers';
import getUser from './controllers/getUser';
import {updateUser} from "@features/users/controllers/updateUser";
import {validateUser, validateUserUpdate} from "@features/users/middleware";
import createUser from "@features/users/controllers/createUser";
import {requireRole} from "@server/middleware/auth";

const router = Router();

router.get('/', getUsers);
router.get('/:id', getUser);
router.patch('/:id', requireRole('Admin'), validateUserUpdate, updateUser);
router.post('/', requireRole('Admin'), validateUser, createUser);

export const userRoutes = router;
