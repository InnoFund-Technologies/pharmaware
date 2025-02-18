import prisma from "@main/prisma";
import { IUser } from "@src/types";

export class UserService {
  getUser(id: string) {
    return prisma.user.findUnique({
      where: {
        id,
      },
    });
  }

  getUsers() {
    return prisma.user.findMany({});
  }
}
