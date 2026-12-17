import {UserService} from "@features/users/services/userService";
import {Request, Response} from "express";
import {sendWriteError} from "@server/lib/sendWriteError";


export default async function createUser(req: Request, res: Response) {
   const service = new UserService();
   try {
      // Check if the request body is an array
      if (Array.isArray(req.body)) {
         // Bulk creation for multiple users
         const users = await service.createUsers(req.body);
         res.status(201).json(users);
      } else {
         // Single user creation
         const user = await service.createUser(req.body);
         res.status(201).json({
            message: 'User added successfully.',
            user
         });
      }
   } catch (error) {
      sendWriteError(res, error, "user");
   }
}