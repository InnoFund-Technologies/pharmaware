import {NextFunction, Request, Response} from 'express';
import {z} from 'zod';

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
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
