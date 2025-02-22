import express from "express";
import {z} from 'zod';

// Define the schema for creating a user
const userSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  firstName: z.string().min(1, { message: "First name is required" }),
  lastName: z.string().min(1, { message: "Last name is required" }),
  roleId: z.string().min(1, { message: "Role ID is required" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters long" }),
});

export const validateUser = async (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  try {
    // Check if the request body is an array
    if (Array.isArray(req.body)) {
      // Validate as an array of drugs
      req.body = userSchema.parse(req.body);
    } else {
      // Validate as a single drug
      req.body = userSchema.parse(req.body);
    }
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Handle validation errors
      res.status(400).json({
        error: 'Validation error',
        details: error.errors.map(err => ({
          message: err.message,
          field: err.path.join('.'),
        })),
      });
    } else {
      // Pass other errors to the error-handling middleware
      next(error);
    }
  }
};
