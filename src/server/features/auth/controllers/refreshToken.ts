import {generateToken} from "@server/middleware/auth";
import {Request, Response} from "express";
import {AuthService} from "@features/auth/service";

export async function refreshUserToken(req: Request, res: Response): Promise<void> {
   const service = new AuthService();
   try {
      const {refreshToken} = req.body; // Client sends the current refresh token
      if (!refreshToken) {
         res.status(400).json({error: "Refresh token required"});
         return;
      }

      // Verify the refresh token exists and is valid
      const session = await service.getRefreshToken(refreshToken);
      if (!session || session.expiresAt < new Date()) {
         res.status(403).json({error: "Invalid or expired refresh token"});
         return;
      }

      // Get the user
      const user = await service.getUserById(session.userId);
      if (!user) {
         res.status(404).json({error: "User not found"});
         return;
      }

      // Generate new access and refresh tokens
      const newAccessToken = generateToken(user, '1m');
      const newRefreshToken = generateToken(user, '1d');

      // Rotate the refresh token: delete the old one and store the new one
      await service.refreshToken(user.id, refreshToken, newRefreshToken); // Fix the arguments here (see below)

      // Send both new tokens to the client
      res.json({
         token: newAccessToken,
         refreshToken: newRefreshToken,
      });
   } catch (error) {
      console.error("Token refresh error:", error);
      res.status(500).json({error: "Failed to refresh token"});
   }
}