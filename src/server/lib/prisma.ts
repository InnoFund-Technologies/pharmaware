import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    datasources: {
        db: {
            url: process.env.DATABASE_URL,
        },
    },
    log: ['error'],
});

// Soft shutdown
process.on('SIGINT', async () => {
    await prisma.$disconnect();
    process.exit();
});

export default prisma;