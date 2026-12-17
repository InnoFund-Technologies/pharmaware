import * as bcrypt from "bcryptjs";
import prisma from "@server/lib/prisma";

const DEFAULT_USER = {
   username: "pharmacist",
   email: "pharmacist@example.com",
   password: "pharmacy",
   firstName: "Default",
   lastName: "Pharmacist",
};

const DEFAULT_ROLE = {
   name: "Pharmacist",
   description: "Manages prescriptions and inventory",
};

/**
 * Creates the demo login, or resets it to its known password and role.
 * Safe to run repeatedly: no other rows are touched.
 */
export async function seedDefaultUser(): Promise<void> {
   // The credentials are public, so they must never reach a real deployment
   if (process.env.NODE_ENV === "production") {
      throw new Error("Refusing to seed the default user in production");
   }

   const salt = await bcrypt.genSalt(12);
   const {username, email, firstName, lastName} = DEFAULT_USER;

   const data = {
      email,
      firstName,
      lastName,
      salt,
      password: await bcrypt.hash(DEFAULT_USER.password, salt),
      // Looked up by name because role ids change whenever roles are reseeded
      role: {
         connectOrCreate: {
            where: {name: DEFAULT_ROLE.name},
            create: DEFAULT_ROLE,
         },
      },
   };

   await prisma.user.upsert({
      where: {username},
      update: data,
      create: {username, ...data},
   });
}

if (require.main === module) {
   seedDefaultUser()
      .then(() => console.log(`Default user ready: ${DEFAULT_USER.username}`))
      .catch((error) => {
         console.error(error);
         process.exitCode = 1;
      })
      .finally(() => prisma.$disconnect());
}
