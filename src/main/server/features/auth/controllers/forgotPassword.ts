import { Request, Response } from "express";
import { AuthService } from "../service";

export async function forgotPassword(req: Request, res: Response) {
  const service = new AuthService();
  try {
    const { email } = req.body;

    // Generate reset token and send email
    await service.initiatePasswordReset(email);

    // Always return success to prevent email enumeration
    res.json({
      message:
        "If an account exists with this email, you will receive password reset instructions",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({
      message: "Failed to process password reset request",
    });
  }
}
