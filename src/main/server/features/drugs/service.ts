import prisma from "@main/prisma";

export class DrugService {
    async getAll() {
        return prisma.drug.findMany({})
    }

}