import prisma from "@server/lib/prisma";

export class UserService {
  getUser(id: string, includePassword?: boolean) {
    return prisma.user.findUnique({
      where: {
        id,
      },
      omit: {
        password: !includePassword
      }
    });
  }

  async getUsers() {
    return prisma.user.findMany({});
  }
}
