const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Helper to create dates for 2025
const createDate = (month, day) => {
    const date = new Date(2025, month - 1, day);
    date.setUTCHours(0, 0, 0, 0);
    return date;
};

const calendarDays = [
    // January 2025
    { date: createDate(1, 1), dayType: "பொங்கல்" },
    { date: createDate(1, 14), dayType: "பொங்கல்" },
    { date: createDate(1, 15), dayType: "மாட்டுப் பொங்கல்" },
    { date: createDate(1, 29), dayType: "அமாவாசை" },

    // February 2025
    { date: createDate(2, 12), dayType: "பௌர்ணமி" },
    { date: createDate(2, 26), dayType: "மகா சிவராத்திரி" },
    { date: createDate(2, 28), dayType: "அமாவாசை" },

    // March 2025
    { date: createDate(3, 14), dayType: "பௌர்ணமி" },
    { date: createDate(3, 14), dayType: "ஹோலி" },
    { date: createDate(3, 30), dayType: "அமாவாசை" },

    // April 2025
    { date: createDate(4, 10), dayType: "ராம நவமி" },
    { date: createDate(4, 13), dayType: "பௌர்ணமி" },
    { date: createDate(4, 14), dayType: "தமிழ் புத்தாண்டு" },
    { date: createDate(4, 29), dayType: "அமாவாசை" },

    // May 2025
    { date: createDate(5, 12), dayType: "பௌர்ணமி" },
    { date: createDate(5, 12), dayType: "புத்த பூர்ணிமா" },
    { date: createDate(5, 28), dayType: "அமாவாசை" },

    // June 2025
    { date: createDate(6, 11), dayType: "பௌர்ணமி" },
    { date: createDate(6, 27), dayType: "அமாவாசை" },

    // July 2025
    { date: createDate(7, 10), dayType: "பௌர்ணமி" },
    { date: createDate(7, 10), dayType: "குரு பூர்ணிமா" },
    { date: createDate(7, 27), dayType: "அமாவாசை" },

    // August 2025
    { date: createDate(8, 9), dayType: "பௌர்ணமி" },
    { date: createDate(8, 16), dayType: "கிருஷ்ண ஜெயந்தி" },
    { date: createDate(8, 25), dayType: "அமாவாசை" },

    // September 2025
    { date: createDate(9, 5), dayType: "விநாயகர் சதுர்த்தி" },
    { date: createDate(9, 7), dayType: "பௌர்ணமி" },
    { date: createDate(9, 24), dayType: "அமாவாசை" },

    // October 2025
    { date: createDate(10, 2), dayType: "நவராத்திரி தொடக்கம்" },
    { date: createDate(10, 6), dayType: "பௌர்ணமி" },
    { date: createDate(10, 11), dayType: "விஜயதசமி" },
    { date: createDate(10, 20), dayType: "தீபாவளி" },
    { date: createDate(10, 24), dayType: "அமாவாசை" },

    // November 2025
    { date: createDate(11, 5), dayType: "பௌர்ணமி" },
    { date: createDate(11, 5), dayType: "கார்த்திகை தீபம்" },
    { date: createDate(11, 23), dayType: "அமாவாசை" },

    // December 2025
    { date: createDate(12, 4), dayType: "பௌர்ணமி" },
    { date: createDate(12, 23), dayType: "அமாவாசை" },
    { date: createDate(12, 25), dayType: "கிறிஸ்துமஸ்" },
];

const festivals = [
    { name: "பொங்கல்", tamilMonth: "தை", date: createDate(1, 14) },
    { name: "மாட்டுப் பொங்கல்", tamilMonth: "தை", date: createDate(1, 15) },
    { name: "மகா சிவராத்திரி", tamilMonth: "மாசி", date: createDate(2, 26) },
    { name: "தமிழ் புத்தாண்டு", tamilMonth: "சித்திரை", date: createDate(4, 14) },
    { name: "ராம நவமி", tamilMonth: "சித்திரை", date: createDate(4, 10) },
    { name: "விநாயகர் சதுர்த்தி", tamilMonth: "ஆவணி", date: createDate(9, 5) },
    { name: "நவராத்திரி", tamilMonth: "புரட்டாசி", date: createDate(10, 2) },
    { name: "விஜயதசமி", tamilMonth: "புரட்டாசி", date: createDate(10, 11) },
    { name: "தீபாவளி", tamilMonth: "ஐப்பசி", date: createDate(10, 20) },
    { name: "கார்த்திகை தீபம்", tamilMonth: "கார்த்திகை", date: createDate(11, 5) },
    { name: "கிருஷ்ண ஜெயந்தி", tamilMonth: "ஆவணி", date: createDate(8, 16) },
];

async function main() {
    console.log('Seeding calendar data...');

    // Clear existing data
    await prisma.calendarDay.deleteMany({});
    await prisma.festival.deleteMany({});

    // Insert calendar days
    for (const day of calendarDays) {
        await prisma.calendarDay.create({ data: day });
        console.log(`Added: ${day.date.toLocaleDateString()} - ${day.dayType}`);
    }

    // Insert festivals
    for (const festival of festivals) {
        await prisma.festival.create({ data: festival });
        console.log(`Added festival: ${festival.name}`);
    }

    console.log('✅ Calendar seeding complete!');
    console.log(`Total calendar days: ${calendarDays.length}`);
    console.log(`Total festivals: ${festivals.length}`);
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
