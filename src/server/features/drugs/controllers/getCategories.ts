import {Request, Response} from "express";
import {ServiceFactory} from "@features/drugs/services";

export default async function getCategories(_req: Request, res: Response) {
   const service = ServiceFactory.getInstance();
   const categoryService = service.getCategoryService();

   try {
      const categories = await categoryService.getCategories()
      if (categories) {
         res.status(200).json(categories)
      } else {
         res.status(400).json({
            message: 'Failed to get categories'
         })
      }
   } catch (error) {
      console.error('Error fetching categories:', error);
      res.status(500).json({
         message: 'Failed to fetch categories',
         error
      });
   }
}