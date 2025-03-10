import {Seeder} from "@database/seeder";
import dosages from "@database/seeds/dosages.json"
import drugForms from "@database/seeds/drugForms.json"
import manufacturers from "@database/seeds/manufacturers.json"
import drugs from "@database/seeds/drugs.json"
import drugCategories from "@database/seeds/drugCategories.json"
import prisma from "@server/lib/prisma";
// import {AuthService} from "@features/auth/service";
import {TDrug} from "@features/drugs/middleware/drugMiddleware";
import {ServiceFactory} from "@features/drugs/services";

const service = ServiceFactory.getInstance();
const drugService = service.getDrugService();
const dosageService = service.getDosageService();
const categoryService = service.getCategoryService();
// const authService = new AuthService()
const formService = service.getFormService();
const manufacturerService = service.getManufacturerService();

async function main() {
   const seeder = new Seeder();

   await seeder.register('dosage', async () => {
      await dosageService.createDosages(dosages)
   }).register('drugCategory', async () => {
      await categoryService.createCategories(drugCategories)
   }).register('drugForms', async () => {
      await formService.createForms(drugForms)
   }).register('manufacturer', async () => {
      await manufacturerService.createManufacturers(manufacturers);
   }).register('drugs', async () => {
      await drugService.createDrugs(drugs as TDrug[]).then((res) => {
         console.log(res)
      })
   }).cleanAll()

   // seeder.register('user', async () => {
   //   await authService.createUsers(user)
   // });
   await seeder.runAll()
}

main()
   .catch((e) => {
      console.error(e)
      process.exit(1)
   })
   .finally(async () => {
      await prisma.$disconnect()
   })