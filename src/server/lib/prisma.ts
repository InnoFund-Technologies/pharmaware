import {PrismaClient} from "@prisma/client";

const prisma = new PrismaClient({
    datasources: {
        db: {
            url: process.env.DATABASE_URL,
        },
    },
    log: ['error', 'warn'], // Added warn level for more comprehensive logging
})

// Improved shutdown handling
const gracefulShutdown = async () => {
    try {
        await prisma.$disconnect();
        console.log('Prisma client disconnected successfully');
        process.exit(0);
    } catch (error) {
        console.error('Error during Prisma disconnection:', error);
        process.exit(1);
    }
};

// Handle various termination signals
process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);
process.on('uncaughtException', async (error) => {
    console.error('Uncaught Exception:', error);
    await gracefulShutdown();
});

export default prisma;