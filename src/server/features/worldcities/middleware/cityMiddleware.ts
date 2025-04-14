import express from "express";
import {z} from "zod";
import {handleValidationError} from "@features/worldcities/middleware/handleValidatorError";

const iso2Schema = z.string().length(2, "ISO2 code must be exactly 2 characters");

const coordinateSchema = z.number()
   .min(-180, "Coordinate cannot be less than -180")
   .max(180, "Coordinate cannot be greater than 180");

// City Schema
export const citySchema = z.object({
   id: z.number().optional(),
   name: z.string().min(1, "City name is required"),
   nameAscii: z.string().min(1, "ASCII name is required"),
   lat: coordinateSchema,
   lng: coordinateSchema,
   adminName: z.string().optional().nullable(),
   isCapital: z.boolean().default(false),
   countryIso2: iso2Schema,
   createdAt: z.date().optional(),
   updatedAt: z.date().optional(),
});

// City Form Schema (for create/update)

export const cityFormSchema = citySchema.omit({
   id: true,
   createdAt: true,
   updatedAt: true,
});

export const bulkCitySchema = z.array(citySchema)

export const validateCity = (
   req: express.Request,
   res: express.Response,
   next: express.NextFunction
) => {
   try {
      if (Array.isArray(req.body)) {
         req.body = bulkCitySchema.parse(req.body);
      } else {
         req.body = cityFormSchema.parse(req.body);
      }
      next();
   } catch (error) {
      handleValidationError(error, res, next);
   }
};

export type CityInput = z.infer<typeof cityFormSchema>;