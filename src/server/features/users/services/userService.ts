import prisma from "@server/lib/prisma";
import {ISafeUser, IUser} from "@src/types";
import * as bcrypt from "bcryptjs";
import {TUser} from "@features/users/validators/userValidator";

export class UserService {
   getUserById(id: number, includePassword?: boolean) {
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
      return prisma.user.findMany({
         omit: {
            password: true,
            updatedAt: true,
            salt: true
         }
      });
   }

   async createUser(user: TUser): Promise<Omit<IUser, 'salt' | 'password'>> {
      // Generate a secure salt and hash the password
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash(user.password, salt);

      const roles = await prisma.role.findMany()
      const roleIds = roles.map((role) => role.id)

      return prisma.user.create({
         data: {
            email: user.email.toLowerCase(),
            password: hashedPassword,
            firstName: user.firstName,
            lastName: user.lastName,
            salt,
            role: {
               connect: {
                  id: roleIds[Math.floor(Math.random() * roleIds.length)],
               }
            }
         },
         omit: {
            salt: true,
            password: true,
         }
      });
   }

   async createUsers(users: TUser[]) {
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
