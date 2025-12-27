const { MongoClient } = require('mongodb');
const dotenv = require('dotenv');
dotenv.config();

const uri = process.env.DATABASE_URL;
const client = new MongoClient(uri);

async function seed() {
    try {
        await client.connect();
        const dbName = uri.split('/').pop().split('?')[0] || 'test';
        const db = client.db(dbName);

        console.log("Seeding sample data...");

        // Sample Users
        const users = [
            { name: "Arun", phone: "9876543210", rasi: "மேஷம்", rasi_en: "Aries", createdAt: new Date() },
            { name: "Bala", phone: "9876543211", rasi: "ரிஷபம்", rasi_en: "Taurus", createdAt: new Date() },
            { name: "Chitra", phone: "9876543212", rasi: "மிதுனம்", rasi_en: "Gemini", createdAt: new Date() },
            { name: "Devi", phone: "9876543213", rasi: "கடகம்", rasi_en: "Cancer", createdAt: new Date() },
            { name: "Elango", phone: "9876543214", rasi: "சிம்மம்", rasi_en: "Leo", createdAt: new Date() },
            { name: "Farina", phone: "9876543215", rasi: "கன்னி", rasi_en: "Virgo", createdAt: new Date() },
            { name: "Ganesh", phone: "9876543216", rasi: "துலாம்", rasi_en: "Libra", createdAt: new Date() },
            { name: "Hari", phone: "9876543217", rasi: "விருச்சிகம்", rasi_en: "Scorpio", createdAt: new Date() },
        ];
        await db.collection('User').deleteMany({});
        await db.collection('User').insertMany(users);
        console.log("Added sample users.");

        // Sample Calendar Days
        const calendarDays = [
            { date: "2024-01-25", dayType: "Pournami", description: "பௌர்ணமி விரதம் மற்றும் வழிபாடு." },
            { date: "2024-02-09", dayType: "Amavasai", description: "அமாவாசை தர்பணம் மற்றும் வழிபாடு." },
            { date: "2024-01-15", dayType: "Festival", description: "பொங்கல் திருநாள் - உழவர் திருநாள்." },
            { date: "2024-04-14", dayType: "Festival", description: "தமிழ் புத்தாண்டு." },
        ];
        await db.collection('CalendarDay').deleteMany({});
        await db.collection('CalendarDay').insertMany(calendarDays);
        console.log("Added sample calendar days.");

        // Sample Stories
        const stories = [
            { title: "விநாயகர் பெருமை", content: "பிள்ளையார் சுழி போட்டு தொடங்கும் எந்த காரியமும் வெற்றியில் முடியும்...", category: "God Stories" },
            { title: "சிவபெருமான் தத்துவம்", content: "ஆடல் வல்லான் ஈசனின் திருதாண்டவம் பற்றிய ஒரு பார்வை...", category: "Philosophy" },
        ];
        await db.collection('Story').deleteMany({});
        await db.collection('Story').insertMany(stories);
        console.log("Added sample stories.");

        // Sample Tips
        const tips = [
            { type: "vastu", title: "வீட்டின் தலைவாசல்", content: "தலைவாசல் எப்போதும் கிழக்கு அல்லது வடக்கு நோக்கி இருப்பது சிறப்பு." },
            { type: "astrology", title: "ராகு காலம்", content: "நல்ல காரியங்களை ராகு காலத்தில் தவிர்ப்பது நல்லது." },
        ];
        await db.collection('Tip').deleteMany({});
        await db.collection('Tip').insertMany(tips);
        console.log("Added sample tips.");

        // App Features
        const features = [
            { label: "நாட்காட்டி", icon: "calendar_today_rounded", route: "/calendar", order: 1, isActive: true },
            { label: "பஞ்சாங்கம்", icon: "access_time_filled_rounded", route: "/gowri-panchangam", order: 2, isActive: true },
            { label: "சுப நாட்கள்", icon: "bedtime_rounded", route: "/muhurtham", order: 3, isActive: true },
            { label: "பண்டிகைகள்", icon: "temple_hindu_rounded", route: "/holidays", order: 4, isActive: true },
            { label: "வாஸ்து/ஆன்மீகம்", icon: "home_repair_service_rounded", route: "/spiritual", order: 5, isActive: true },
            { label: "ராசி பலன்", icon: "auto_awesome_mosaic_rounded", route: "/rasi-palan", order: 6, isActive: true },
            { label: "பெயர்ச்சி பலன்", icon: "compare_arrows_rounded", route: "/transit", order: 7, isActive: true },
            { label: "AI ஜோதிடர்", icon: "psychology_rounded", route: "/ai-chat", order: 8, isActive: true },
            { label: "திருமண பொருத்தம்", icon: "favorite_rounded", route: "/marriage-matching", order: 9, isActive: true },
            { label: "கருவிகள்", icon: "construction_rounded", route: "/smart-tools", order: 10, isActive: true },
            { label: "கதைகள்", icon: "menu_book_rounded", route: "/stories", order: 11, isActive: true },
        ];
        await db.collection('Feature').deleteMany({});
        await db.collection('Feature').insertMany(features);
        console.log("Added app features.");

        console.log("Seeding completed successfully!");

    } catch (err) {
        console.error("Seeding failed:", err);
    } finally {
        await client.close();
    }
}

seed();
