import express from "express";
import {z} from "zod";
import {Gender, KinRelationship, MaritalStatus} from "@prisma/client";
import {countrySchema} from "@features/worldcities/middleware/countryMiddleware";
import {citySchema} from "@features/worldcities/middleware/cityMiddleware";

// Base schemas for reuse
const dateSchema = z.preprocess((val) => {
   if (typeof val === "string" || val instanceof Date) return new Date(val);
}, z.date());

const emailSchema = z.string().email().optional().or(z.literal(""));
const phoneSchema = z.string().regex(/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/).optional();

// Address Schema
export const addressSchema = z.object({
   id: z.number().optional(),
   house: z.string().min(1, "House/street is required"),
   cityId: z.number().min(1, "City is required"),
   countryIso2: z.string().min(1, "Country iso2 is required"),
   patientId: z.number().optional(),
   manufacturerId: z.number().optional(),
   country: countrySchema.optional(),
   city: citySchema.optional(),
});

// NextOfKin Schema
export const nextOfKinSchema = z.object({
   id: z.number().optional(),
   name: z.string().min(1, "Name is required"),
   relationship: z.nativeEnum(KinRelationship),
   telephone: z.string().min(1, "Phone number is required"),
   patientId: z.number().optional(),
});

// MedicalRecord Schema
export const medicalRecordSchema = z.object({
   id: z.number().optional(),
   weight: z.number().min(0, "Weight must be positive"),
   height: z.number().min(0, "Height must be positive"),
   lastWeightDate: z.date().optional(),
   lastHeightDate: z.date().optional(),
   medicalAidNumber: z.string().optional(),
   bloodPressure: z.string(),
   notes: z.string().optional(),
   lastVisit: dateSchema,
   patientId: z.number().optional(),
   physicianId: z.number().min(1, "Physician is required"),
})

// Patient Schema
export const patientSchema = z.object({
   id: z.number().optional(),
   name: z.string().min(1, "Name is required"),
   dateOfBirth: dateSchema.refine(
      (date) => date <= new Date(),
      "Date of birth cannot be in the future"
   ),
   gender: z.nativeEnum(Gender),
   maritalStatus: z.nativeEnum(MaritalStatus),
   prefix: z.string().optional(),
   primaryLanguage: z.string().optional(),
   religion: z.string().optional(),
   suffix: z.string().optional(),
   patientId: z.number().optional(),
   mobile: phoneSchema,
   email: emailSchema,
   healthTelephone: phoneSchema,
   addedBy: z.number().min(1, "Added by user is required"),

   // Relations
   addresses: z.array(addressSchema).optional(),
   nextOfKin: nextOfKinSchema.optional(),
   medicalRecord: medicalRecordSchema.optional(),

   // Timestamps
   createdAt: dateSchema.optional(),
   updatedAt: dateSchema.optional(),
   deletedAt: dateSchema.optional().nullable(),
});

// Patient Create/Update Form Schema (for frontend forms)
export const patientFormSchema = patientSchema.omit({
   id: true,
   createdAt: true,
   updatedAt: true,
   deletedAt: true
}).extend({
   addresses: z.array(addressSchema.omit({
      id: true,
      patientId: true,
      manufacturerId: true
   })),
   nextOfKin: nextOfKinSchema.omit({
      id: true,
      patientId: true
   }).optional(),
   medicalRecord: medicalRecordSchema.omit({
      id: true,
      patientId: true
   }).optional(),
});

const patientArraySchema = z.array(patientFormSchema);

// Who registered a patient is set once, from the signed-in user
const patientUpdateSchema = patientFormSchema.omit({addedBy: true}).partial();

export type TUpdatePatient = z.infer<typeof patientUpdateSchema>;

const validate = (schemaFor: (body: unknown) => z.ZodTypeAny) => async (
   req: express.Request,
   res: express.Response,
   next: express.NextFunction
) => {
   try {
      req.body = schemaFor(req.body).parse(req.body);
      next();
   } catch (error) {
      if (error instanceof z.ZodError) {
         // Handle validation errors
         res.status(400).json({
            message: 'Validation error',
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

export const validatePatient = validate((body) => Array.isArray(body) ? patientArraySchema : patientFormSchema);
export const validatePatientUpdate = validate(() => patientUpdateSchema);
