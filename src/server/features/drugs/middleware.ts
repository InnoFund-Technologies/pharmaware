import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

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

const drugsSchema = z.array(drugSchema);

export const validateDrugInput = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    req.body = drugSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        error: 'Validation error',
        details: error.errors.map(err => ({
          message: err.message,
          field: err.path.join('.')
        }))
      });
    }
    next(error);
  }
};

export const validateDrugsInput = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    req.body = drugsSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({
        error: 'Validation error',
        details: error.errors.map(err => ({
          message: err.message,
          field: err.path.join('.')
        }))
      });
    }
    next(error);
  }
};