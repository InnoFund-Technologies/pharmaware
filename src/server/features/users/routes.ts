import {Router} from 'express';
import getUsers from './controllers/getUsers';
import getUser from './controllers/getUser';
import {updateUser} from "@server/features/users/controllers/updateUser";
import {validateUser} from "@server/features/users/middleware";
import createUser from "@server/features/users/controllers/createUser";

const router = Router();

router.get('/', getUsers);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.post('/', validateUser, createUser);

export const userRoutes = router;
