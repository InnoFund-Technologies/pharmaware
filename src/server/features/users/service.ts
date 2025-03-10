import prisma from "@server/lib/prisma";
import {ISafeUser, IUser} from "@src/types";
import * as bcrypt from "bcryptjs";

export class UserService {
   getUserById(id: string, includePassword?: boolean) {
      return prisma.user.findUnique({
         where: {
            id,
         },
         omit: {
            salt: true,
            password: !includePassword
         }
      });
   }

   async getUsers() {
      return prisma.user.findMany({});
   }

   async createUser(user: Omit<IUser, 'salt' | 'updatedAt' | 'createdAt' | 'id' | 'lastLogin'>): Promise<Omit<IUser, 'salt' | 'password'>> {
      // Generate a secure salt and hash the password
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash(user.password, salt);

      // Create the user in the database with the hashed password
      // Remove sensitive data before returning

      return prisma.user.create({
         data: {
            email: user.email.toLowerCase(),
            password: hashedPassword,
            firstName: user.firstName,
            lastName: user.lastName,
            salt,
            role: {
               connect: {
                  id: user.roleId
               }
            }
         },
         omit: {
            salt: true,
            password: true,
         }
      });
   }

   async createUsers(users: Omit<IUser, 'updatedAt' | 'createdAt' | 'id'>[]) {
      return Promise.all(users.map((user) => this.createUser(user)))
   }

   // User retrieval methods
   async getUserByEmail(email: string): Promise<ISafeUser | null> {
      return prisma.user.findUnique({
         where: {email: email.toLowerCase()},
         omit: {
            password: true,
            salt: true
         }
      });
   }

   async updateUser(id: number, data: Partial<Omit<IUser, 'id'>>) {

      return prisma.drug.update({
         where: {id},
         data,
         select: Object.keys(data).reduce((acc, key) => ({
            ...acc,
            [key]: true
         }), {})
      });

   }

}
