import { z } from "zod";
import express from "express";
import {handleValidationError} from "@features/worldcities/middleware/handleValidatorError";

// Base schemas for reuse
const dateSchema = z.preprocess((val) => {
   if (typeof val === "string" || val instanceof Date) return new Date(val);
}, z.date());

const iso2Schema = z.string().length(2, "ISO2 code must be exactly 2 characters");
const iso3Schema = z.string().length(3, "ISO3 code must be exactly 3 characters");

// Country Schema
export const countrySchema = z.object({
   iso2: iso2Schema,
   iso3: iso3Schema,
   name: z.string().min(1, "Country name is required"),
   createdAt: dateSchema.optional(),
   updatedAt: dateSchema.optional(),
});

// Country Form Schema (for create/update)
export const countryFormSchema = countrySchema.omit({
   createdAt: true,
   updatedAt: true,
});

// Validation middleware
export const validateCountry = (
   req: express.Request,
   res: express.Response,
   next: express.NextFunction
) => {
   try {
      if (Array.isArray(req.body)) {
         req.body = z.array(countryFormSchema).parse(req.body);
      } else {
         req.body = countryFormSchema.parse(req.body);
      }
      next();
   } catch (error) {
      handleValidationError(error, res, next);
   }
};

export type CountryInput = z.infer<typeof countryFormSchema>;
