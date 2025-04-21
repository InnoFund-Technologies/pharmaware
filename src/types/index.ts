import {
   Drug,
   DrugCategory,
   DrugForm,
   DrugPrice,
   DrugStrength,
   Manufacturer,
   PrescriptionDrug,
   Prisma,
} from "@src/prisma/client";
import {z} from "zod";
import {manufacturerSchema} from "@features/drugs/middleware/manufacturerMiddleware";
import {drugDosageSchema} from "@features/drugs/middleware/dosageMiddleware";
import {
   addressSchema,
   medicalRecordSchema,
   nextOfKinSchema,
   patientSchema
} from "@features/patients/middleware/patientMiddleware";
import {roleSchema} from "@features/users/validators/roleValidator";
import {physicianMiddleware} from "@features/patients/middleware/physicianMiddleware";
import {userSchema} from "@features/users/validators/userValidator";
import {countrySchema} from "@features/worldcities/middleware/countryMiddleware";
import {citySchema} from "@features/worldcities/middleware/cityMiddleware";

/* eslint-disable @typescript-eslint/no-namespace */
declare global {
   namespace Express {
      interface Request {
         user: Omit<ISafeUser, "role">
      }
   }

   interface Window {
      electron: {
         getServerStatus: () => void;
         minimize: () => void;
         maximize: () => void;
         isMaximized: () => Promise<boolean>;
         close: () => void;
         getAuthToken: () => void;
         setAuthToken: (token: string) => string;
         fetch: (endpoint: RequestInfo, data?: RequestInit) => Promise<Response>;
         auth: (channel: 'sign-in' | 'clear-token' | 'verify-token' | 'refresh-token', credentials?: {
            email: string,
            password: string
         }) => Promise<{
            user: IUser
         } | {
            error: string
         } | {
            valid: boolean;
            user?: ISafeUser;
            error?: string;
         } | {
            success: boolean;
            error?: string;
         }>;

      };
   }
}

export type ISafeUser = Omit<IUser, "password" | "salt">

export interface IDrugForm extends DrugForm {
   drugPrice?: DrugPrice[]
}

export interface IDrugStrength extends Omit<DrugStrength, 'createdAt' | 'updatedAt' | 'drugId'> {
   unit?: IUnit;
}

export interface IDrugPrice extends Omit<DrugPrice, 'sellingPrice' | 'costPrice' | 'createdAt' | 'updatedAt' | 'drugId'> {
   manufacturer?: Manufacturer;
   form?: IDrugForm;
   strength?: IDrugStrength;
   sellingPrice: number;
   costPrice: number;
}

export interface IDrug extends Omit<Drug, 'quantity'> {
   prices?: IDrugPrice[]
   manufacturers?: Manufacturer[]
   strength?: IDrugStrength[]
   category?: DrugCategory;
   quantity: number;
   forms?: DrugForm[]
   prescriptions?: PrescriptionDrug[]
}


export type IDrugCategory = Prisma.DrugCategoryGetPayload<any>;

export type IUnit = Prisma.UnitGetPayload<any>;

export type IDrugDosage = Prisma.DosageGetPayload<any>;

export type IPrescription = Prisma.PrescriptionGetPayload<any>;

export type ISale = Prisma.SaleGetPayload<any>;

export type IManufacturer = z.infer<typeof manufacturerSchema>
export type IDosageForm = z.infer<typeof drugDosageSchema>
export type IPatient = z.infer<typeof patientSchema>;
export type IAddress = z.infer<typeof addressSchema>;
export type INextOfKin = z.infer<typeof nextOfKinSchema>;
export type IMedicalRecord = z.infer<typeof medicalRecordSchema>;
export type IRole = z.infer<typeof roleSchema>
export type IPhysician = z.infer<typeof physicianMiddleware>
export type IUser = z.infer<typeof userSchema>
export type ICountry = z.infer<typeof countrySchema>;
export type ICity = z.infer<typeof citySchema>;