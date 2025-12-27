const prisma = require('../utils/prisma');

const getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        console.error("getAllUsers Error:", error);
        res.status(500).json({ error: error.message });
    }
};

const getStats = async (req, res) => {
    try {
        const userCount = await prisma.user.count();
        const calendarCount = await prisma.calendarDay.count();
        const storyCount = await prisma.story.count();
        const tipCount = await prisma.tip.count();
        res.json({
            totalUsers: userCount,
            totalCalendarEntries: calendarCount,
            totalStories: storyCount,
            totalTips: tipCount
        });
    } catch (error) {
        console.error("getStats Error:", error);
        res.status(500).json({ error: error.message });
    }
};

const addCalendarDay = async (req, res) => {
    try {
        const { date, dayType } = req.body;
        const d = new Date(date);
        d.setUTCHours(0, 0, 0, 0);

        const calendarDay = await prisma.calendarDay.upsert({
            where: { date: d },
            update: { dayType },
            create: { date: d, dayType }
        });

        res.status(201).json({ message: "Calendar day updated successfully", calendarDay });
    } catch (error) {
        console.error("addCalendarDay Error:", error);
        res.status(500).json({ error: error.message });
    }
};

const deleteCalendarDay = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.calendarDay.delete({
            where: { id }
        });
        res.json({ message: "Calendar day deleted successfully" });
    } catch (error) {
        console.error("deleteCalendarDay Error:", error);
        res.status(500).json({ error: error.message });
    }
};

const getAllFestivals = async (req, res) => {
    try {
        const festivals = await prisma.festival.findMany({
            orderBy: { date: 'asc' }
        });
        res.json(festivals);
    } catch (error) {
        console.error("getAllFestivals Error:", error);
        res.status(500).json({ error: error.message });
    }
};

const addFestival = async (req, res) => {
    try {
        const { name, tamilMonth, date } = req.body;
        const festival = await prisma.festival.create({
            data: {
                name,
                tamilMonth,
                date: new Date(date)
            }
        });
        res.status(201).json({ message: "Festival added successfully", festival });
    } catch (error) {
        console.error("addFestival Error:", error);
        res.status(500).json({ error: error.message });
    }
};

const deleteFestival = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.festival.delete({
            where: { id }
        });
        res.json({ message: "Festival deleted successfully" });
    } catch (error) {
        console.error("deleteFestival Error:", error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllUsers,
    getStats,
    addCalendarDay,
    deleteCalendarDay,
    getAllFestivals,
    addFestival,
    deleteFestival
};
