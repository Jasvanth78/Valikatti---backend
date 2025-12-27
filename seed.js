const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const amavasaiDates = [
        new Date(2025, 0, 29), // Jan
        new Date(2025, 1, 27), // Feb
    ];

    const pournamiDates = [
        new Date(2025, 0, 13), // Jan
        new Date(2025, 1, 11), // Feb
    ];

    for (const d of amavasaiDates) {
        d.setHours(0, 0, 0, 0);
        await prisma.calendarDay.upsert({
            where: { date: d },
            update: { dayType: "அமாவாசை" },
            create: { date: d, dayType: "அமாவாசை" }
        });
    }

    for (const d of pournamiDates) {
        d.setHours(0, 0, 0, 0);
        await prisma.calendarDay.upsert({
            where: { date: d },
            update: { dayType: "பௌர்ணமி" },
            create: { date: d, dayType: "பௌர்ணமி" }
        });
    }

    console.log("Seed data added successfully.");
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
