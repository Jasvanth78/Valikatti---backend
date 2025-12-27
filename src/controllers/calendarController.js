const prisma = require('../utils/prisma');

const getTodaySpecialVal = async (req, res) => {
    try {
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);

        const dayData = await prisma.calendarDay.findUnique({
            where: { date: today }
        });

        res.json(dayData || { dayType: "Normal", description: "இன்று ஒரு சாதாரண நாள்." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getMonthCalendar = async (req, res) => {
    try {
        const { year, month } = req.params;
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0);
        startDate.setUTCHours(0, 0, 0, 0);
        endDate.setUTCHours(23, 59, 59, 999);

        const calendarDays = await prisma.calendarDay.findMany({
            where: {
                date: {
                    gte: startDate,
                    lte: endDate,
                },
            },
            orderBy: { date: 'asc' }
        });

        res.json(calendarDays);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getTodaySpecialVal, getMonthCalendar };
