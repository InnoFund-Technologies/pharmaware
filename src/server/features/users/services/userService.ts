import prisma from "@server/lib/prisma";
import {ISafeUser, IUser} from "@src/types";
import {TUpdateUser} from "@features/users/middleware";
import * as bcrypt from "bcryptjs";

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

   async getUserWithRole(id: number): Promise<ISafeUser | null> {
      const user = await prisma.user.findUnique({
         where: {id},
         omit: {salt: true, password: true},
         include: {role: {select: {name: true}}},
      });
      return user && {...user, role: user.role.name};
   }

   /** The few fields the sign-in screen needs, as it runs before anyone is signed in. */
   getSignInOptions() {
      return prisma.user.findMany({
         select: {id: true, email: true, username: true, firstName: true, lastName: true},
         orderBy: {firstName: 'asc'},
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

   async createUser(user: Omit<IUser, 'id'>): Promise<Omit<IUser, 'password'>> {
      // Generate a secure salt and hash the password
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash(user.password, salt);

      return prisma.user.create({
         data: {
            email: user.email.toLowerCase(),
            username: user.username?.toLowerCase(),
            password: hashedPassword,
            firstName: user.firstName,
            lastName: user.lastName,
            salt,
            role: {
               connect: {
                  id: user.roleId,
               }
            }
         },
         omit: {
            salt: true,
            password: true,
         }
      });
   }

   async createUsers(users: IUser[]) {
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

   async updateUser(id: number, data: TUpdateUser): Promise<ISafeUser> {
      return prisma.user.update({
         where: {id},
         data: {
            ...data,
            email: data.email?.toLowerCase(),
            username: data.username?.toLowerCase(),
         },
         omit: {
            salt: true,
            password: true,
         }
      });
   }

}
