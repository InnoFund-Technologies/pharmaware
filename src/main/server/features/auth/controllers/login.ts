import { Request, Response } from "express"; 
import { generateToken } from "@server/middleware/auth";
import { AuthService } from "../service";

export async function login(req: Request, res: Response): Promise<void> {
    const service = new AuthService
    try {
      const { email, password } = req.body;

      // Authenticate user
      const user = await service.validateUser(email, password);
      if (!user) {
        res.status(400).json({
          message: "Invalid email or password",
        });
        return;
      }

      // Generate new token
      const token = generateToken(user);

      res.json({
        message: "Login successful",
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        },
        token,
      });
    } catch (error) {
      console.error("Login error:", error);
    }
  }
