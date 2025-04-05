import {TRole} from "@features/users/validators/roleValidator";
import prisma from "@server/lib/prisma";

export class RoleService {
   createRoles(roles: TRole[]) {
      return prisma.role.createMany({
         data: roles.map((role) => ({
            name: role.name,
            description: role.description,
         })),
         skipDuplicates: true,
      })
   }
}