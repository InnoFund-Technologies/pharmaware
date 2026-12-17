import express from "express";
import {z} from 'zod';

// Define the schema for creating a user
const newUserSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  firstName: z.string().min(1, { message: "First name is required" }),
  lastName: z.string().min(1, { message: "Last name is required" }),
  // Optional; "@" is reserved so a username can never be mistaken for an email
  username: z.string().trim().min(3).regex(/^[^@\s]+$/, { message: "Username cannot contain spaces or @" }).optional(),
  roleId: z.coerce.number({ message: "Role ID is required" }).int().positive({ message: "Role ID is required" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters long" }),
});

// Passwords are changed through /auth/change-password, never here
const updateUserSchema = newUserSchema.omit({ password: true }).partial();

export type TUpdateUser = z.infer<typeof updateUserSchema>;

const validate = (schema: z.ZodTypeAny) => async (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  try {
    req.body = schema.parse(req.body);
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

export const validateUser = validate(newUserSchema);
export const validateUserUpdate = validate(updateUserSchema);
