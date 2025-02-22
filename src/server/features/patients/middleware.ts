import express from "express";

import {z} from 'zod';
import {MaritalStatus} from "@prisma/client";

// Extract enum values as an array
const maritalStatusValues = Object.values(MaritalStatus) as [MaritalStatus, ...MaritalStatus[]]

// Define the enum schema
const MaritalStatusEnum = z.enum(maritalStatusValues);


// Schema for Patient
const patientSchema = z.object({
  prefix: z.string().min(1, {message: "Prefix is required"}),
  name: z.string().min(1, {message: "Name is required"}),
  dateOfBirth: z.string().datetime({message: "Invalid date format"}),
  gender: z.string().min(1, {message: "Gender is required"}),
  maritalStatus: MaritalStatusEnum, // Use the enum here
  primaryLanguage: z.string().min(1, {message: "Primary language is required"}),
  religion: z.string().min(1, {message: "Religion is required"}),
  suffix: z.number().optional(),
  mobile: z.string().min(1, {message: "Mobile number is required"}),
  email: z.string().email({message: "Invalid email address"}),
  healthTelephone: z.string().min(1, {message: "Health telephone is required"}),
  addedBy: z.string().min(1, {message: "Added by is required"}),
});

export const validatePatient = async (
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) => {
  try {
    // Check if the request body is an array
    if (Array.isArray(req.body)) {
      // Validate as an array of drugs
      req.body = patientSchema.parse(req.body);
    } else {
      // Validate as a single drug
      req.body = patientSchema.parse(req.body);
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
