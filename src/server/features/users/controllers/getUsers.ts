import {Request, Response} from "express";
import {UserService} from "../services/userService";

export default async function getUsers(req: Request, res: Response) {
  const service = new UserService();
  try {
    const users = await service.getUsers();
    if (users) {
      res.status(200).json(users);
    } else {
      res.status(400).json({
        message: "Failed to get user",
      });
    }
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      message: "Failed to fetch users",
      error
    });
  }
}
