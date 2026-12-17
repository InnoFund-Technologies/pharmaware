import { Request, Response } from "express";
import { AuthService } from "../service";

export async function changePassword(req: Request, res: Response) {
  const service = new AuthService();
  const id = req.user?.id;
  try {
    if (!id) {
      res.status(400).json({
        message: "Invalid user",
      });
    } else {
      const { currentPassword, newPassword } = req.body;

      // Verify current password
      const isValid = await service.verifyPassword(id, currentPassword);

      if (!isValid) {
        res.status(400).json({
          message: "Current password is incorrect",
        });
        return;
      }

      // Update password
      await service.updatePassword(id, newPassword);

      res.status(200).json({
        message: "Password updated successfully",
      });
    }
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({
      message: "Failed to change password",
    });
  }
}
