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
