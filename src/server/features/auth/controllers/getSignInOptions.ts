import {Request, Response} from "express";
import {AuthService} from "../service";

export async function getSignInOptions(_req: Request, res: Response) {
   const service = new AuthService();
   try {
      res.json(await service.getSignInOptions());
   } catch (error) {
      console.error("Sign-in options error:", error);
      res.status(500).json({message: "Failed to fetch users"});
   }
}
