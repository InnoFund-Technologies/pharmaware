import * as jwt from "jsonwebtoken";
import {ISafeUser} from "@src/types";
import {NextFunction, Request, Response} from "express";
import {UserService} from "@server/features/users/service";

interface TokenPayload {
  id: string;

  [key: string]: unknown;
}

const JWT_SECRET = process.env.JWT_SECRET as string;

/**
 * Verifies a JWT token and returns the decoded user information.
 * @param token - The JWT token to verify.
 * @returns A Promise that resolves to the User object if the token is valid, or null if invalid.
 */
export async function verifyToken(
  token?: string
): Promise<Omit<ISafeUser, "role" | "password" | "salt">> {
  if (!token) throw new Error('No token provided');

  try {
    // Verify the token using the secret key
    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;

    // Ensure the decoded payload contains the required user information
    if (decoded) {
      const service = new UserService();
      // Query the database to check if the user exists
      const user = await service.getUserById(decoded.id);

      if (user) {
        return user;
      } else {
        throw new Error('User not found in the database');
      }
    } else {
      // 
      throw new Error('Token is invalid or missing required information');
    }
  } catch (error: any) {
    throw new Error(error)
  }
}

export function generateToken(user: Omit<ISafeUser, "role">): string {
  // Create a token with the user's ID and other data
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    JWT_SECRET,
    {expiresIn: "1h"}
  );
}

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const token = req.headers['bearer'];

  if (!token)
    return next(new Error("Unauthorized: No token provided"));

  return verifyToken(token as string)
    .then((user) => {
      if (!user) {
        // Pass error to error handler
        return next(new Error("Unauthorized: Invalid token"));
      }
      req.user = user;
      return next();
    })
    .catch((error) => {
      // Pass error to error handler
      return next(error);
    });
}
