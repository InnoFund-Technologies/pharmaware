import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export default async function getDrugs(req: Request, res: Response) {
    const service = ServiceFactory.getInstance()
    const drugService = service.getDrugService();

    try {
        const drugs = await drugService.getDrugs()
        if (drugs) {
            res.status(200).json(drugs)
        } else {
            res.status(400).json({
                message: 'Failed to get drugs'
            })
        }
    } catch (error) {
        console.error('Error fetching drugs:', error);
        res.status(500).json({
            message: 'Failed to fetch comment',
            error
        });
    }
}