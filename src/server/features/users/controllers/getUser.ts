import {Request, Response} from "express";
import {UserService} from "../services/userService";

export default async function getUser(req: Request, res: Response) {
  const service = new UserService();
  try {
    const user = await service.getUserById(+req.user.id);
    if (user) {
      res.status(200).json(user);
    }
    res.status(400).json({
      message: "Failed to get user",
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({
      message: "Failed to fetch user",
      error
    });
  }
}
