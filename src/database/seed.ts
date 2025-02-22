import {Seeder} from "@database/seeder";
import dosages from "@database/seeds/dosages.json"
import user from "@database/seeds/users.json"
import prisma from "@server/lib/prisma";
import {DosageService} from "@server/features/dosage/service";
import {AuthService} from "@server/features/auth/service";

const dosageService = new DosageService()
const authService = new AuthService()

async function main() {
  const seeder = new Seeder();
  seeder.register('dosage', async () => {
    await dosageService.createDosages(dosages)
  });

  seeder.register('user', async () => {
    await authService.createUsers(user)
  });
  await seeder.runAll({clean: true})
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })