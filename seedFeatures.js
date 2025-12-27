const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const featuresList = [
    { name: "நாட்காட்டி", route: "/calendar", icon: "calendar_today_rounded", order: 1, isActive: true },
    { name: "பஞ்சாங்கம்", route: "/panchangam", icon: "access_time_filled_rounded", order: 2, isActive: true },
    { name: "சுப முகூர்த்தம்", route: "/subha-muhurtham", icon: "bedtime_rounded", order: 3, isActive: true },
    { name: "பண்டிகைகள்", route: "/festivals", icon: "temple_hindu_rounded", order: 4, isActive: true },
    { name: "வாஸ்து / ஆன்மீகம்", route: "/tips", icon: "home_repair_service_rounded", order: 5, isActive: true },
    { name: "ராசி பலன்", route: "/rasi-palan", icon: "auto_awesome_mosaic_rounded", order: 6, isActive: true },
    { name: "பெயர்ச்சி பலன்கள்", route: "/transit", icon: "compare_arrows_rounded", order: 7, isActive: true },
    { name: "AI ஜோதிடர்", route: "/ai-chat", icon: "psychology_rounded", order: 8, isActive: true },
    { name: "திருமண பொருத்தம்", route: "/matching", icon: "favorite_rounded", order: 9, isActive: true },
    { name: "கருவிகள்", route: "/tools", icon: "construction_rounded", order: 10, isActive: true },
    { name: "கதைகள்", route: "/stories", icon: "menu_book_rounded", order: 11, isActive: true },
];

async function main() {
    console.log('Seeding features...');

    // Clear existing features
    await prisma.feature.deleteMany({});

    // Insert new features
    for (const feat of featuresList) {
        await prisma.feature.create({ data: feat });
        console.log(`Created feature: ${feat.name}`);
    }

    console.log('✅ Seeding complete!');
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
