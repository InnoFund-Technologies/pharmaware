import {randomUUID} from "crypto";
import * as jwt from "jsonwebtoken";
import {Prisma} from "@prisma/client";
import {ISafeUser} from "@src/types";
import {NextFunction, Request, Response} from "express";
import {UserService} from "@features/users/services/userService";
import {JWT_SECRET} from "@server/lib/env";

export type RoleName = "Pharmacist" | "Technician" | "Admin" | "Clerk" | "Manager";

type TokenType = "access" | "refresh";

const TOKEN_LIFETIME = {access: "30m", refresh: "1d"} as const;

/** An error the error handler reports with the given HTTP status. */
class HttpError extends Error {
   constructor(public statusCode: number, message: string) {
      super(message);
   }
}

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
): Promise<ISafeUser> {
   if (!token) throw new Error('No token provided');

   // Verify the token using the secret key
   const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;

   // A refresh token may only be exchanged, never used to call the API
   if (decoded?.type === "access") {
      const service = new UserService();
      // Query the database to check if the user exists
      const user = await service.getUserWithRole(+decoded.id);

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

export function generateToken(user: Omit<ISafeUser, "role">, type: TokenType): string {
   // Create a token with the user's ID and other data
   return jwt.sign(
      {
         id: user.id,
         email: user.email,
         type,
      },
      JWT_SECRET,
      // The id keeps two tokens issued in the same second distinct
      {expiresIn: TOKEN_LIFETIME[type], jwtid: randomUUID()}
   );
}

export function authMiddleware(
   req: Request,
   _res: Response,
   next: NextFunction
) {
   const authHeader = req.headers.authorization;

   if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new HttpError(401, "Unauthorized: No token provided"));
   }

   const token = authHeader.split(' ')[1];

   return verifyToken(token)
      .then((user) => {
         if (!user) {
            return next(new HttpError(401, "Unauthorized: Invalid token"));
         }
         req.user = user;
         return next();
      })
      .catch((error) => {
         // Database failures are not the caller's fault, so they stay a 500
         if (error instanceof Prisma.PrismaClientKnownRequestError || error instanceof Prisma.PrismaClientInitializationError) {
            return next(error);
         }
         return next(new HttpError(401, "Unauthorized: Invalid or expired token"));
      });
}

/** Allows only the given roles. Use after authMiddleware. */
export function requireRole(...roles: RoleName[]) {
   return (req: Request, _res: Response, next: NextFunction) => {
      if (roles.includes(req.user?.role as RoleName)) {
         return next();
      }
      return next(new HttpError(403, "You do not have permission to do this"));
   };
}
