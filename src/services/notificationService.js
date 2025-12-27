const cron = require('node-cron');
const { getDB } = require('../../index');
const { generateTamilContent } = require('./geminiService');

// Run every day at 7:00 AM
cron.schedule('0 7 * * *', async () => {
    console.log('Running daily notification job...');

    try {
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);

        const db = getDB();
        if (!db) {
            console.log('Database not connected yet, skipping notification job.');
            return;
        }

        const dayData = await db.collection('CalendarDay').findOne({ date: today });
        const specialDay = dayData ? dayData.dayType : "Normal";

        const users = await db.collection('User').find().toArray();

        for (const user of users) {
            const prompt = `இன்று ${specialDay}. ${user.rasi} ராசிக்காரர்களுக்கு ஒரு சிறிய நேர்மறையான காலைச் செய்தி (notification text) உருவாக்கவும்.`;
            const notificationText = await generateTamilContent(prompt);

            console.log(`Notification for ${user.name}: ${notificationText}`);
        }
    } catch (error) {
        console.error('Notification Job Error:', error);
    }
});
