import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export async function deleteDosage(req: Request, res: Response) {
    const {id} = req.params;

    const service = ServiceFactory.getInstance();
    const dosageService = service.getDosageService();

    try {
        await dosageService.deleteDosage(+id);
        res.status(204).send(); // No content
    } catch (error) {
        console.error("Error deleting dosage:", error);
        res.status(500).json({
            message: "Failed to delete dosage",
            error
        });
    }
}