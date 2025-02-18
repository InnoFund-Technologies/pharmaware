import { Request, Response } from "express"; 
import {DrugService} from "../service";

export async function getDrugs(req: Request, res: Response) {
    const service = new  DrugService()
    try {
        const drugs = await service.getAll()
        if (drugs) {
            res.status(200).json(drugs)
        }
        res.status(400).json({
            message: 'Failed to get drugs'
        })
    } catch (error) {
        console.error('Error fetching drugs:', error);
        res.status(500).json({
            message: 'Failed to fetch comment',
        });
    }
}