import {Request, Response} from "express";
import {WorldCities} from "@features/worldcities/service";
import {Prisma} from "@src/prisma/client";

export default async function getCities(req: Request, res: Response) {
   const {countryIso2, query, limit = 10} = req.query;
   const service = new WorldCities();

   let searchParams: Prisma.CityAggregateArgs = {
      where: {
         countryIso2: countryIso2 as string,
      },
      take: Number(limit),
   };

   if (query) {
      searchParams = {
         ...searchParams,
         where: {
            ...searchParams.where,
            name: {
               contains: String(query),
               mode: 'insensitive',
            },
         },
         orderBy: {
            name: 'asc',
         },
      }
   }

   try {
      const cities = await service.getCities(searchParams);
      if (cities) {
         res.status(200).json(cities)
      } else {
         res.status(400).json({
            message: 'Failed to get cities'
         })
      }
   } catch (error) {
      console.error('Error fetching cities:', error);
      res.status(500).json({
         message: 'Failed to fetch cities',
      });
   }
}