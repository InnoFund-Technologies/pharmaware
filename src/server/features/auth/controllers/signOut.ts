import { Request, Response } from "express";
import { AuthService } from "../service";

// Holding the refresh token is what proves the session is the caller's, so this
// works even after the access token has expired.
export async function signOut(req: Request, res: Response) {
  const service = new AuthService();
  try {
    const refreshToken = req.body?.refreshToken;
    if (typeof refreshToken !== "string" || !refreshToken) {
      res.status(400).json({
        message: "Refresh token required",
      });
      return;
    }

    await service.revokeRefreshToken(refreshToken);

    res.json({
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({
      message: "Failed to logout",
    });
  }
}
