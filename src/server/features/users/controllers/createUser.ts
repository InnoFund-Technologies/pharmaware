import {UserService} from "@features/users/services/userService";
import {Request, Response} from "express";


export default async function createUser(req: Request, res: Response) {
  const service = new UserService();
  try {
    // Check if the request body is an array
    if (Array.isArray(req.body)) {
      // Bulk creation for multiple drugs
      const newDrugs = await service.createUsers(req.body);
      res.status(201).json(newDrugs);
    } else {
      // Single drug creation
      const newDrug = await service.createUser(req.body);
      res.status(201).json(newDrug);
    }
  } catch (error) {
    console.error("Error creating drug:", error);
    res.status(500).json({
      message: "Failed to create drug",
      error
    });
  }
}