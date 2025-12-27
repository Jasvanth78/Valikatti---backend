const { PrismaClient } = require('@prisma/client');

// Singleton Prisma Client to avoid multiple instances
const prisma = global.prisma || new PrismaClient({
    log: ['error', 'warn'],
});

if (process.env.NODE_ENV !== 'production') {
    global.prisma = prisma;
}

module.exports = prisma;
