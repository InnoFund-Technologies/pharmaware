import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export async function deleteDrug(req: Request, res: Response) {
    const {id} = req.params;

    const service = ServiceFactory.getInstance()
    const drugService = service.getDrugService();

    try {
        await drugService.deleteDrug(+id);
        res.status(204).send(); // No content
    } catch (error) {
        console.error("Error deleting drug:", error);
        res.status(500).json({
            message: "Failed to delete drug",
            error
        });
    }
}