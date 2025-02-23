import {Seeder} from "@database/seeder";
import dosages from "@database/seeds/dosages.json"
import drugForms from "@database/seeds/drugForms.json"
import manufacturers from "@database/seeds/manufacturers.json"
import drugs from "@database/seeds/drugs.json"
import drugCategories from "@database/seeds/drugCategories.json"
import prisma from "@server/lib/prisma";
import {AuthService} from "@features/auth/service";
import {TDrug} from "@features/drugs/middleware";
import {DrugService} from "@features/drugs/service";

const drugService = new DrugService()
const authService = new AuthService()

async function main() {
  const seeder = new Seeder();

  await seeder.register('dosage', async () => {
    await drugService.createDosages(dosages)
  }).register('drugCategory', async () => {
    await drugService.createCategory(drugCategories)
  }).register('drugForms', async () => {
    await drugService.createDrugForms(drugForms)
  }).register('manufacturer', async () => {
    await drugService.createManufacturer(manufacturers);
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