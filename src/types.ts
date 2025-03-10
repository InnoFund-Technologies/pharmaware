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
         fetch: (endpoint: string, data?: RequestInit) => Promise<Response>;
         auth: (channel: 'signIn' | 'clearToken' | 'verifyToken', credentials?: {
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
   get: <T>(endpoint: string, data?: Record<string, unknown>) => Promise<ApiResponse<T>>;
   post: <T>(endpoint: string, data: Record<string, unknown>) => Promise<ApiResponse<T>>;
   patch: <T>(endpoint: string, data: Record<string, unknown>) => Promise<ApiResponse<T>>;
   delete: <T>(endpoint: string, data: Record<string, unknown>) => Promise<ApiResponse<T>>;
}

// This interface helps us handle API responses consistently
export interface ApiResponse<T> {
   data: T | null;
   success: boolean;
   message?: string;
   error?: unknown;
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
   dosages: IDosage[];
   categories: IDrugCategory[];
   manufacturers: IManufacturer[];
};

export type IDosage = Prisma.DosageGetPayload<{
   include: {
      _count: true;
   };
}>;

export type IDrugCategory = Prisma.DrugCategoryGetPayload<any>;

export type IUnit = Prisma.UnitGetPayload<any>;

export type IDrugForm = Prisma.DrugFormGetPayload<any>;

export type IDrugStrength = Prisma.DrugStrengthGetPayload<any>;

export type IPatient = Prisma.PatientGetPayload<{
   include: {
      _count: true;
   };
}>;

export type IManufacturer = Prisma.ManufacturerGetPayload<{
   include: {
      _count: true;
   };
}>
