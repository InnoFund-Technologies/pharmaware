import {Seeder} from "@database/seeder";
import dosages from "@database/seeds/dosages.json"
import drugForms from "@database/seeds/drugForms.json"
import manufacturers from "@database/seeds/manufacturers.json"
import drugs from "@database/seeds/drugs.json"
import patients from "@database/seeds/patients.json"
import physicians from "@database/seeds/physicians.json"
import users from "@database/seeds/users.json"
import roles from "@database/seeds/roles.json"
import drugCategories from "@database/seeds/drugCategories.json"
import prisma from "@server/lib/prisma";
import {AuthService} from "@features/auth/service";
import {ServiceFactory} from "@features/drugs/services";
import {PatientService} from "@features/patients/services/patientService";
import {TPatient} from "@features/patients/middleware/middleware";
import {PatientFactory} from "@features/patients/services";
import {TUser} from "@features/users/validators/userValidator";
import {UserFactory} from "@features/users/services";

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

const roleService = userFactory.getRoleService()

async function main() {
   const seeder = new Seeder();

   await seeder.register('dosage', async () => {
      await dosageService.createDosages(dosages)
   }).register('drugCategory', async () => {
      await categoryService.createCategories(drugCategories)
   }).register('drugForm', async () => {
      await formService.createForms(drugForms)
   }).register('manufacturer', async () => {
      await manufacturerService.createManufacturers(manufacturers);
   }).register('drug', async () => {
      await drugService.seedDrugs(drugs)
   }).register('role', async () => {
      await roleService.createRoles(roles)
   }).register('user', async () => {
      await authService.createUsers(users as unknown as TUser[])
   }).register('physician', async () => {
      await physicianService.createPhysicians(physicians)
   }).register('patient', async () => {
      await patientService.createPatients(patients as unknown as TPatient[])
   }).cleanAll()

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