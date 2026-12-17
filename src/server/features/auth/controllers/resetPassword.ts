import { Request, Response } from "express"; 
import { AuthService } from "../service";

export async function resetPassword(req: Request<{ token: string }>, res: Response) {
    const service = new AuthService()
    try {
      const { token } = req.params;
      const { newPassword } = req.body;

      // Verify reset token and update password
      const success = await service.resetPassword(token, newPassword);

      if (!success) {
        res.status(400).json({
          message: "Invalid or expired reset token",
        });
      } else {
        res.json({
          message: "Password has been reset successfully",
        });
      }
    } catch (error) {
      console.error("Reset password error:", error);
      res.status(500).json({
        message: "Failed to reset password",
      });
    }
  }