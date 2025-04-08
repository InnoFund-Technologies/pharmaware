import * as jwt from "jsonwebtoken";
import {SignOptions} from "jsonwebtoken";
import {ISafeUser} from "@src/types";
import {NextFunction, Request, Response} from "express";
import {UserService} from "@features/users/services/userService";
import {JWT_SECRET} from "@server/lib/env";

interface TokenPayload {
   id: string;

   [key: string]: unknown;
}

/**
 * Verifies a JWT token and returns the decoded user information.
 * @param token - The JWT token to verify.
 * @returns A Promise that resolves to the User object if the token is valid, or null if invalid.
 */
export async function verifyToken(
   token?: string
): Promise<Omit<ISafeUser, "role" | "password" | "salt">> {
   if (!token) throw new Error('No token provided');

   // Verify the token using the secret key
   const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;

   // Ensure the decoded payload contains the required user information
   if (decoded) {
      const service = new UserService();
      // Query the database to check if the user exists
      const user = await service.getUserById(+decoded.id);

      if (user) {
         return user;
      } else {
         throw new Error('User not found in the database');
      }
   } else {
      //
      throw new Error('Token is invalid or missing required information');
   }

}

export function generateToken(user: Omit<ISafeUser, "role">, expiresIn: SignOptions['expiresIn'] = '1m'): string {
   // Create a token with the user's ID and other data
   return jwt.sign(
      {
         id: user.id,
         email: user.email,
      },
      JWT_SECRET,
      {expiresIn}
   );
}

export function authMiddleware(
   req: Request,
   _res: Response,
   next: NextFunction
) {
   const authHeader = req.headers.authorization;

   if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new Error("Unauthorized: No token provided"));
   }

   const token = authHeader.split(' ')[1];

   return verifyToken(token)
      .then((user) => {
         if (!user) {
            return next(new Error("Unauthorized: Invalid token"));
         }
         req.user = user;
         return next();
      })
      .catch((error) => {
         return next(error);
      });
}
