import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export default async function getDosages(req: Request, res: Response) {

    const service = ServiceFactory.getInstance();
    const dosageService = service.getDosageService();


    try {
        const drugs = await dosageService.getDosages()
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