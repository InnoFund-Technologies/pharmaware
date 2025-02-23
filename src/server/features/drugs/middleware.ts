import {NextFunction, Request, Response} from 'express';
import {z} from 'zod';

// Schema for a single drug
const drugSchema = z.object({
  tradeName: z.string().min(1, { message: "Trade name is required and cannot be empty." }),
  genericName: z.string().min(1, { message: "Generic name is required and cannot be empty." }),
  registrationNo: z.string().min(1, { message: "Registration number is required and cannot be empty." }),
  qrCode: z.string().optional(),
  dateRegistered: z.string().datetime({ message: "Date registered must be a valid ISO 8601 date string." }),
  expiryDate: z.string().datetime({ message: "Expiry date must be a valid ISO 8601 date string." }),
  form: z.array(z.string()).min(1, { message: "Form is required and cannot be empty." }),
  categoriesForDistribution: z.string().min(1, { message: "Category is required and cannot be empty." }),
  strength: z.string().min(1, { message: "Strength is required and cannot be empty." }),
  manufacturers: z.array(z.string()).min(1, { message: "Manufacturer is required and cannot be empty." }),
  applicantName: z.string().min(1, { message: "Applicant name is required and cannot be empty." }),
  principalName: z.string().min(1, { message: "Principal name is required and cannot be empty." }),
  dosages: z.array(z.number()).optional(),
});

const drugCategorySchema = z.object({
  code: z.string().min(1, {message: "Code is required."}),
  name: z.string().min(1, {message: "Name is required."}),
  description: z.string().min(1, {message: "Description is required."}),
  drug: drugSchema.optional(),
  drugId: z.number().optional(),
})

export type TDrugCategory = z.infer<typeof drugCategorySchema>

const drugFormSchema = z.object({
  code: z.string().min(1, {message: "Code is required."}),
  form: z.string().min(1, {message: "Form is required."}),
  category: z.string().min(1, {message: "Category is required."}),
  description: z.string().min(1, {message: "Description is required."}),
  drug: drugSchema.optional(),
  drugId: z.number().optional(),
})

export type TDrugForm = z.infer<typeof drugFormSchema>

const drugDosageSchema = z.object({
  code: z.string().min(1, {message: "Code is required."}),
  instruction: z.string().min(1, {message: "Instruction is required."}),
})

export type TDosageForm = z.infer<typeof drugDosageSchema>

export type TDrug = z.infer<typeof drugSchema>

const schemas = {
  drugSchema,
  drugCategorySchema,
  drugDosageSchema,
  drugFormSchema
}

// Combined validation middleware
export const validateDrugInput = (schema: keyof typeof schemas) => async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Check if the request body is an array
    if (Array.isArray(req.body)) {
      // Validate as an array of drugs
      req.body = schemas[schema].parse(req.body);
    } else {
      // Validate as a single drug
      req.body = schemas[schema].parse(req.body);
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