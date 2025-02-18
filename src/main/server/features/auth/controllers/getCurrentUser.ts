import { Request, Response } from "express";
import { AuthService } from "../service";

export async function getCurrentUser(req: Request, res: Response) {
  const service = new AuthService();
  const id = req.user?.id;
  try {
    if (!id) {
      res.status(400).json({
        message: "Invalid user",
      });
    } else {
      const user = await service.findUserById(id);

      if (!user) {
        res.status(400).json({
          message: "Failed to fetch user",
        });
      } else {
        res.status(200).json({
          user: {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
          },
        });
      }
    }
  } catch (error) {
    console.error("Get current user error:", error);
    res.status(500).json({
      message: "Failed to fetch user details",
    });
  }
}
