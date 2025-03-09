import { Request, Response } from "express";
import { AuthService } from "../service";

export async function signOut(req: Request, res: Response) {
  const service = new AuthService();
  try {
    const id = req.user?.id;
    if (!id) {
      res.status(400).json({
        message: "Invalid user",
      });
    } else {
      // Optional: Add token to blacklist if implementing token invalidation
      await service.invalidateToken(id);

      res.json({
        message: "Logged out successfully",
      });
    }
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({
      message: "Failed to logout",
    });
  }
}
