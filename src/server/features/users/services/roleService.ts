import prisma from "@server/lib/prisma";
import {IRole} from "@src/types";

export class RoleService {
   createRoles(roles: IRole[]) {
      return prisma.role.createMany({
         data: roles,
         skipDuplicates: true,
      })
   }
}