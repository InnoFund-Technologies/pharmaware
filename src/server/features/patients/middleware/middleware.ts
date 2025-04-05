import express from "express";

import {z} from 'zod';
import {Gender, MaritalStatus} from "@prisma/client";

// Extract enum values as an array
const maritalStatusValues = Object.values(MaritalStatus) as [MaritalStatus, ...MaritalStatus[]]

// Define the enum schema
const MaritalStatusEnum = z.enum(maritalStatusValues);

const gender = Object.values(Gender) as [Gender, ...Gender[]];

const GenderEnum = z.enum(gender);

// Schema for Patient
const patientSchema = z.object({
   id: z.number().optional(),
   prefix: z.string().min(1, {message: "Prefix is required"}),
   name: z.string().min(1, {message: "Name is required"}),
   dateOfBirth: z.string().datetime({message: "Invalid date format"}),
   gender: GenderEnum,
   maritalStatus: MaritalStatusEnum, // Use the enum here
   primaryLanguage: z.string().min(1, {message: "Primary language is required"}),
   religion: z.string().min(1, {message: "Religion is required"}),
   suffix: z.string().optional(),
   mobile: z.string().min(1, {message: "Mobile number is required"}),
   email: z.string().email({message: "Invalid email address"}),
   healthTelephone: z.string().min(1, {message: "Health telephone is required"}),
   addedBy: z.number().min(1, {message: "Added by is required"}),
   addresses: z.array(z.object({
      id: z.string().optional(),
      house: z.string().min(1, {message: "Address is required"}),
      city: z.string().min(1, {message: "City is required"}),
      state: z.string().min(1, {message: "State is required"}),
      patientId: z.number().optional(),
      manufacturerId: z.string().optional(),
   })).optional(),
   nextOfKin: z.object({
      id: z.string().optional(),
      name: z.string().min(1, {message: "Next of Kin is required"}),
      telephone: z.string().min(1, {message: "Telephone is required"}),
      patientId: z.number().optional(),
   }).optional(),
   account: z.object({
      id: z.string().optional(),
      balance: z.number().min(1, {message: "Balance is required"}),
      status: z.string().min(1, {message: "Status is required"}),
      patientId: z.number().optional(),
   }).optional(),
   medicalRecord: z.object({
      id: z.string().optional(),
      weight: z.number().min(1, {message: "Weight is required"}),
      height: z.number().min(1, {message: "Height is required"}),
      medicalAidNumber: z.string().min(1, {message: "Medical Aid is required"}),
      bloodPressure: z.string().min(1, {message: "BloodPressure is required"}),
      notes: z.string().optional(),
      lastVisit: z.date().min(new Date(), {message: "LastVisit is required"}),
      patientId: z.number().optional(),
      physicianId: z.number().optional(),
   }).optional()
});

export type TPatient = z.infer<typeof patientSchema>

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
