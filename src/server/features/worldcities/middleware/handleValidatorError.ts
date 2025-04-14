import express from "express";
import {z} from "zod";

export const handleValidationError = (
   error: unknown,
   res: express.Response,
   next: express.NextFunction
) => {
   if (error instanceof z.ZodError) {
      res.status(400).json({
         error: "Validation error",
         details: error.errors.map((err) => ({
            message: err.message,
            field: err.path.join("."),
         })),
      });
   } else {
      next(error);
   }
};