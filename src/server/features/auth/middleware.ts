import {NextFunction, Request, Response} from 'express';
import {z} from 'zod';

const registerSchema = z.object({
   email: z.string().email(),
   password: z.string().min(8),
   firstName: z.string().min(1),
   lastName: z.string().min(1),
});

const loginSchema = z.object({
   email: z.string({
      required_error: "Email is required",
      invalid_type_error: "Email must be a string",
   })
      .email("Please enter a valid email address"),

   password: z.string({
      required_error: "Password is required",
      invalid_type_error: "Password must be a string",
   }).min(2, 'Password must be at least 8 characters'),
   // .min(8, "Password must be at least 8 characters long")
   // .regex(
   //    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
   //    "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
   // )
});
export const validateRegisterInput = async (
   req: Request,
   res: Response,
   next: NextFunction
) => {
   try {
      req.body = registerSchema.parse(req.body);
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
      } else {
         next(error);
      }
   }
};

export const validateLoginInput = async (
   req: Request,
   res: Response,
   next: NextFunction
) => {
   try {
      req.body = loginSchema.parse(req.body);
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
      } else {
         next(error);
      }
   }
};
