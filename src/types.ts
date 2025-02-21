import {Prisma} from "@prisma/client";

declare module "express-serve-static-core" {
  interface Request {
    user: IUser;
  }
}

declare global {
  interface Window {
    electron: {
      getServerStatus: () => void;
      minimize: () => void;
      maximize: () => void;
      isMaximized: () => Promise<boolean>;
      close: () => void;
      getAuthToken: () => void;
      setAuthToken: (token: string) => string;
      fetch: <T>(endpoint: string, data?: T) => Promise<T>;
    };
  }
}

export interface ApiClient {
  get: <T>(endpoint: string, id?: string) => Promise<T>;
  post: <T>(
    method: "create" | "read" | "update" | "delete" | "action" | "login",
    endpoint: string,
    data: Record<string, unknown>
  ) => Promise<T>;
  patch: <T>(endpoint: string, data: Record<string, unknown>) => Promise<T>;
  delete: <T>(endpoint: string, id: string) => Promise<T>;
}

// This interface helps us handle API responses consistently
export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export type IUser = Prisma.UserGetPayload<{
  include: {
    role: true;
  };
}>;

export type IDrug = Prisma.DrugGetPayload<{
  include: {
    _count: true;
  };
}>;

export type IPatient = Prisma.PatientGetPayload<{
  include: {
    _count: true;
  };
}>;
