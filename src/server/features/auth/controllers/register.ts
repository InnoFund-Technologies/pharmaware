import { Request, Response } from "express"; 
import { AuthService } from "../service";
import { generateToken } from "@server/middleware/auth";

  export async function register(req: Request, res: Response) {
    const service = new AuthService();
    try {
      const { email, password, firstName, lastName } = req.body;

      // Check if user already exists
      const existingUser = await service.findUserByEmail(email);
      if (existingUser) {
        res.status(400).json({
          message: "User with this email already exists",
        });
      }

      // Create new user
      const user = await service.createUser({
        password,
        firstName,
        lastName,
        email,
        roleId: "64ba868c-408c-47ff-be5e-b47b459f8657",
      });

      // Generate authentication token
      const token = generateToken(user);

      res.status(200).json({
        message: "Registration successful",
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
        },
        token,
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({
        message: "Failed to register user",
      });
    }
  }