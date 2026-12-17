import {Request, Response} from "express";
import {UserService} from "../services/userService";

export default async function getUser(req: Request, res: Response) {
  const service = new UserService();
  try {
    const user = await service.getUserById(+req.params.id);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({
        message: "User not found",
      });
    }
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({
      message: "Failed to fetch user",
      error
    });
  }
}
