import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

// Schema for a single drug
const drugSchema = z.object({
  tradeName: z.string().min(1),
  genericName: z.string().min(1),
  registrationNo: z.string().min(1),
  qrCode: z.string().optional(),
  dateRegistered: z.string().datetime(),
  expiryDate: z.string().datetime(),
  form: z.string().min(1),
  categoriesForDistribution: z.string().min(1),
  strength: z.string().min(1),
  manufacturer: z.string().min(1),
  applicantName: z.string().min(1),
  principalName: z.string().min(1),
});

// Schema for an array of drugs
const drugsSchema = z.array(drugSchema);

// Combined validation middleware
export const validateDrugInput = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Check if the request body is an array
    if (Array.isArray(req.body)) {
      // Validate as an array of drugs
      req.body = drugsSchema.parse(req.body);
    } else {
      // Validate as a single drug
      req.body = drugSchema.parse(req.body);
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