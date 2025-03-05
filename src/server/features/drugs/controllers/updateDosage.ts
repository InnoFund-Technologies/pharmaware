import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export async function updateDosage(req: Request, res: Response) {
    const {id} = req.params;

    const service = ServiceFactory.getInstance();
    const dosageService = service.getDosageService();

    try {
        const updatedDosage = await dosageService.updateDosage(+id, req.body);
        if (updatedDosage) {
            res.status(200).json(updatedDosage);
        } else {
            res.status(404).json({
                message: "Dosage not found",
            });
        }
    } catch (error) {
        console.error("Error updating dosage:", error);
        res.status(500).json({
            message: "Failed to update dosage",
            error
        });
    }
}