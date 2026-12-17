import {NextFunction, Request, Response} from 'express';
import {z} from 'zod';

const newPassword = z.string({required_error: "New password is required"})
   .min(8, "Password must be at least 8 characters");

const changePasswordSchema = z.object({
   currentPassword: z.string({required_error: "Current password is required"}),
   newPassword,
});

const resetPasswordSchema = z.object({newPassword});

const loginSchema = z.object({
   // Accepts an email address or a username; the field name is kept for existing clients
   email: z.string({
      required_error: "Email or username is required",
      invalid_type_error: "Email or username must be a string",
   })
      .trim()
      .min(1, "Email or username is required")
      .refine(
         (value) => !value.includes('@') || z.string().email().safeParse(value).success,
         "Please enter a valid email address"
      ),

   password: z.string({
      required_error: "Password is required",
      invalid_type_error: "Password must be a string",
   }).min(1, 'Password is required'),
   // .min(8, "Password must be at least 8 characters long")
   // .regex(
   //    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
   //    "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
   // )
});

const validate = (schema: z.ZodTypeAny) => async (
   req: Request,
   res: Response,
   next: NextFunction
) => {
   try {
      req.body = schema.parse(req.body);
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

export const validateLoginInput = validate(loginSchema);
export const validateChangePassword = validate(changePasswordSchema);
export const validateResetPassword = validate(resetPasswordSchema);

/** Returns what is wrong with a new password, or undefined if it is acceptable. */
export const validateNewPassword = (value: unknown): string | undefined =>
   newPassword.safeParse(value).error?.errors[0].message;
