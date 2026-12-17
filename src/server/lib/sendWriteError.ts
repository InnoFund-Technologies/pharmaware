import {Response} from "express";
import {Prisma} from "@prisma/client";

/** Reports a failed create, update or delete with a status the client can act on. */
export function sendWriteError(res: Response, error: unknown, entity: string): void {
   if (error instanceof Prisma.PrismaClientKnownRequestError) {
      switch (error.code) {
         case "P2002":
            res.status(409).json({message: `A ${entity} with the same details already exists.`});
            return;
         case "P2003":
            res.status(409).json({message: `The ${entity} is linked to other records.`});
            return;
         case "P2025":
            res.status(404).json({message: `The ${entity}, or a record it refers to, was not found.`});
            return;
      }
   }

   console.error(`Failed to save ${entity}:`, error);
   res.status(500).json({message: `Failed to save ${entity}`});
}
