import * as jwt from "jsonwebtoken";
import {IUser} from "@src/types";
import {NextFunction, Request, Response} from "express";
import {UserService} from "@server/features/users/service";
import {compare} from "bcryptjs";

interface TokenPayload {
  id: string;
  password: string;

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
): Promise<Omit<IUser, "role"> | null> {
  if (!token) return null;

  try {
    // Verify the token using the secret key
    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;

    // Ensure the decoded payload contains the required user information
    if (decoded && decoded.id && decoded.password) {
      const service = new UserService();
      // Query the database to check if the user exists
      const user = await service.getUser(decoded.id);

      if (user) {
        const isMatch = compare(user.password, decoded.password);
        if (!isMatch) return null;
        return user;
      } else {
        // User not found in the database
        return null;
      }
    } else {
      // Token is invalid or missing required information
      return null;
    }
  } catch (error) {
    // Handle token verification errors (e.g., expired token, invalid signature)
    console.error("Token verification failed:", error);
    return null;
  }
}

export function generateToken(user: Omit<IUser, "role">): string {
  // Create a token with the user's ID and other data
  console.log('JWT_SECRET', JWT_SECRET)
  return jwt.sign(
    {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      password: user.password,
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
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(400).json({message: "Unauthorized: No token provided"});
  }

  const token = authHeader?.split(" ")[1];

  verifyToken(token)
    .then((user) => {
      // Explicitly typing user as IUser or null
      if (!user) {
        return res.status(401).json({message: "Unauthorized: Invalid token"});
      }
      // req.user = user;
      next();
    })
    .catch((error) => {
      console.error("Error verifying token:", error);
      res.status(500).json({message: "Internal Server Error"});
    });
}
