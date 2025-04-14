import prisma from "@server/lib/prisma";
import {CityInput} from "@features/worldcities/middleware/cityMiddleware";
import {CountryInput} from "@features/worldcities/middleware/countryMiddleware";

export class WorldCities {
   async createCity(data: CityInput) {
      return prisma.city.create({
         data: {
            name: data.name,
            nameAscii: data.nameAscii,
            lat: data.lat,
            lng: data.lng,
            adminName: data.adminName,
            isCapital: data.isCapital || false,
            country: {
               connect: {
                  iso2: data.countryIso2
               }
            },
         },
      });
   }

   async createCities(cities: CityInput[]) {
      return prisma.city.createMany({
         data: cities,
         skipDuplicates: true,
      });
   }

   async createCountry(data: CountryInput) {
      return prisma.country.create({data})
   }

   async createCountries(countries: CountryInput[]) {
      return prisma.country.createMany({
         data: countries,
         skipDuplicates: true
      })
   }

   async getCountries() {
      return prisma.country.findMany()
   }

   async getCities(searchParams: any) {
      return prisma.city.findMany(searchParams)
   }
}