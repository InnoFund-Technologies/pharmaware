import {Request, Response} from "express";
import {generateToken} from "@server/middleware/auth";
import {AuthService} from "../service";

export async function signIn(req: Request, res: Response): Promise<void> {
   const service = new AuthService();
   try {
      const { email, password } = req.body;

      const user = await service.validateUser(email, password);

      if (!user) {
         res.status(401).json({ error: "Invalid username or password" });
         return;
      }

      const token = generateToken(user, 'access');
      const refreshToken = generateToken(user, 'refresh');

      await service.createToken(user.id, refreshToken);

      res.json({
         message: "Login successful",
         user: {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
         },
         token,
         refreshToken,
      });

   } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Internal server error" });
   }
}
