import {Request, Response} from "express";
import {sendWriteError} from "@server/lib/sendWriteError";
import {ServiceFactory} from "@features/drugs/services";

export async function createDrug(req: Request, res: Response) {
   const service = ServiceFactory.getInstance()
   const drugService = service.getDrugService();
   try {
      const newDrug = await drugService.createDrug(req.body);
      res.status(201).json(newDrug);
   } catch (error) {
      sendWriteError(res, error, "drug");
   }
}
