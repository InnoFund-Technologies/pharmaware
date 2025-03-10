import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export default async function getForms(_req: Request, res: Response) {
    const service = ServiceFactory.getInstance();
    const formService = service.getFormService();


    try {
        const forms = await formService.getForms()
        if (forms) {
            res.status(200).json(forms)
        } else {
            res.status(400).json({
                message: 'Failed to get forms'
            })
        }
    } catch (error) {
        console.error('Error fetching forms:', error);
        res.status(500).json({
            message: 'Failed to fetch forms',
            error
        });
    }
}