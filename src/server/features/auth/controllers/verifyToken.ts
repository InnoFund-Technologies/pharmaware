import {Request, Response} from "express";

// Add these controller functions to your auth controller
export async function verifyUserToken(req: Request, res: Response): Promise<void> {
   // Since authMiddleware already verifies the token and attaches user data,
   // we can simply return the user information
   res.json({
      valid: true,
      user: req.user
   });
}