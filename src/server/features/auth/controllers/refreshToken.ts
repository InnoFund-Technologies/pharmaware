import { generateToken } from "@server/middleware/auth";
import { Request, Response } from "express";

export async function refreshUserToken(req: Request, res: Response) {
  try {
    if (!req.user) {
      res.status(400).json({
        message: "Invalid user",
      });
    } else {
      // Generate new token for current user
      const token = generateToken(req.user);

      res.json({ token });
    }
  } catch (error) {
    console.error("Token refresh error:", error);
    res.status(500).json({
      message: "Failed to refresh token",
    });
  }
}
