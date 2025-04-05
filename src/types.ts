import {Prisma} from "@prisma/client";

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
         auth: (channel: 'signIn' | 'clearToken' | 'verifyToken' | 'refreshToken', credentials?: {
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

export interface ApiClient {
   get: (endpoint: string, data?: any) => Promise<Response>;
   post: (endpoint: string, data: any) => Promise<Response>;
   patch: (endpoint: string, data: any) => Promise<Response>;
   delete: (endpoint: string, data: any) => Promise<Response>;
   fetchFn: (input: RequestInfo, init?: RequestInit) => Promise<Response>;
}

export type ISafeUser = Omit<IUser, "password" | "salt">

export type IUser = Prisma.UserGetPayload<{
   include: {
      role: true;
   };
}>;

export type IDrug = Omit<Prisma.DrugGetPayload<any>, 'quantity'> & {
   quantity: number;
   strength: IDrugStrength[];
   forms: IDrugForm[];
   dosages: IDrugDosage[];
   prices: IDrugPrice[];
   category: IDrugCategory;
   manufacturers: IManufacturer[];
};


export type IDrugCategory = Prisma.DrugCategoryGetPayload<any>;

export type IUnit = Prisma.UnitGetPayload<any>;

export type IDrugForm = Prisma.DrugFormGetPayload<any>

export type IDrugStrength = Prisma.DrugStrengthGetPayload<any> & {
   unit: IUnit;
};

export type IDrugDosage = Prisma.DosageGetPayload<any>;

export type IDrugPrice = Prisma.DrugPriceGetPayload<any>;

export type INextOfKin = Prisma.NextOfKinGetPayload<any>;

export type IPrescription = Prisma.PrescriptionGetPayload<any>;

export type ISale = Prisma.SaleGetPayload<any>;

export type IMedicalRecord = Prisma.MedicalRecordGetPayload<any>;

export type IPatient = Prisma.PatientGetPayload<any> & {
   nextOfKin?: INextOfKin;
   medicalRecord: IMedicalRecord;
   prescriptions?: IPrescription;
   sales?: ISale[];
};

export type IManufacturer = Prisma.ManufacturerGetPayload<{
   include: {
      _count: true;
   };
}>
