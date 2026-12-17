import {Request, Response} from "express";
import {sendWriteError} from "@server/lib/sendWriteError";
import {AuthService} from "../service";

export async function register(req: Request, res: Response) {
   const service = new AuthService();
   try {
      const user = await service.createUser(req.body);

      res.status(201).json({
         message: "Registration successful",
         user: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
         },
      });
   } catch (error) {
      sendWriteError(res, error, "user");
   }
}
