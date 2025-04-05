import {Request, Response} from "express";
import {UserService} from "../services/userService";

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
    console.error("Error updating user:", error);
    res.status(500).json({
      message: "Failed to update user",
      error
    });
  }
}