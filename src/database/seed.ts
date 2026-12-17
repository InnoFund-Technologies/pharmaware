import {Seeder} from "@database/seeder";
import dosages from "@database/seeds/dosages.json"
import drugForms from "@database/seeds/drugForms.json"
import manufacturers from "@database/seeds/manufacturers.json"
import drugs from "@database/seeds/drugs.json"
import patients from "@database/seeds/patients.json"
import physicians from "@database/seeds/physicians.json"
import users from "@database/seeds/users.json"
import countries from "@database/seeds/countries.json"
import cities from "@database/seeds/cities.json"
import roles from "@database/seeds/roles.json"
import drugCategories from "@database/seeds/drugCategories.json"
import prisma from "@server/lib/prisma";
import {seedDefaultUser} from "@database/seedDefaultUser";
import {AuthService} from "@features/auth/service";
import {ServiceFactory} from "@features/drugs/services";
import {PatientService} from "@features/patients/services/patientService";
import {PatientFactory} from "@features/patients/services";
import {UserFactory} from "@features/users/services";
import {ICity, IPatient, IUser} from "@src/types";
import {WorldCities} from "@features/worldcities/service";

const drugFactory = ServiceFactory.getInstance();
const patientFactory = PatientFactory.getInstance();
const userFactory = UserFactory.getInstance();

const drugService = drugFactory.getDrugService();
const dosageService = drugFactory.getDosageService();
const categoryService = drugFactory.getCategoryService();
const authService = new AuthService()
const formService = drugFactory.getFormService();
const manufacturerService = drugFactory.getManufacturerService();

const physicianService = patientFactory.getPhysicianService()

const patientService = new PatientService();

const worldCitiesService = new WorldCities();

const roleService = userFactory.getRoleService()

async function main() {
   const seeder = new Seeder();

   await seeder.register('dosage', async () => {
      await dosageService.createDosages(dosages);
   }).register('drugCategory', async () => {
      await categoryService.createCategories(drugCategories);
   }).register('drugForm', async () => {
      await formService.createForms(drugForms);
   }).register('manufacturer', async () => {
      await manufacturerService.createManufacturers(manufacturers);
   }).register('drug', async () => {
      await drugService.seedDrugs(drugs);
   }).register('role', async () => {
      await roleService.createRoles(roles);
   }).register('user', async () => {
      // Role ids change whenever roles are reseeded, so users refer to them by name
      const roles = await prisma.role.findMany();
      await authService.createUsers(users.map(({role, ...user}) => ({
         ...user,
         roleId: roles.find(({name}) => name === role)?.id,
      })) as IUser[]);
   }).register('defaultUser', seedDefaultUser).register('physician', async () => {
      await physicianService.createPhysicians(physicians);
   }).register('country', async () => {
      await worldCitiesService.createCountries(countries);
   }).register('city', async () => {
      await worldCitiesService.createCities(cities as unknown as ICity[]);
   }).cleanAll()

   // await seeder.run('country', {clean: true})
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