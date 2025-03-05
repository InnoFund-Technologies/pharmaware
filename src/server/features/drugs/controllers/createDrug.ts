import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export async function createDrug(req: Request, res: Response) {
    const service = ServiceFactory.getInstance()
    const drugService = service.getDrugService();

    try {
        // Check if the request body is an array
        if (Array.isArray(req.body)) {
            // Bulk creation for multiple drugs
            const newDrugs = await drugService.createDrugs(req.body);
            res.status(201).json(newDrugs);
        } else {
            // Single drug creation
            const newDrug = await drugService.createDrug(req.body);
            res.status(201).json(newDrug);
        }
    } catch (error) {
        console.error("Error creating drug:", error);
        res.status(500).json({
            message: "Failed to create drug",
            error
        });
    }
}