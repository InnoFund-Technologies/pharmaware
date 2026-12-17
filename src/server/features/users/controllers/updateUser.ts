import {Request, Response} from "express";
import {UserService} from "../services/userService";
import {sendWriteError} from "@server/lib/sendWriteError";

export async function updateUser(req: Request, res: Response) {
  const {id} = req.params;
  const service = new UserService();
  try {
    const updatedUser = await service.updateUser(+id, req.body);
    if (updatedUser) {
      res.status(200).json(updatedUser);
    } else {
      res.status(404).json({
        message: "User not found",
      });
    }
  } catch (error) {
    sendWriteError(res, error, "user");
  }
}