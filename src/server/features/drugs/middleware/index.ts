import {NextFunction, Request, Response} from 'express';
import {z} from 'zod';
import {drugCategorySchema} from './categoryMiddleware';
import {drugFormSchema} from './formMiddleware';
import {drugDosageSchema} from './dosageMiddleware';
import {drugCreateSchema, drugUpdateSchema} from './drugMiddleware';


const schemas = {
   drugCreateSchema,
   drugUpdateSchema,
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