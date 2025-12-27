const prisma = require('../utils/prisma');

const getNews = async (req, res) => {
    try {
        const news = await prisma.news.findMany({
            orderBy: { date: 'desc' }
        });
        res.json(news);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch news" });
    }
};

const createNews = async (req, res) => {
    try {
        const { title, content, date, imageUrl, source, category } = req.body;
        const news = await prisma.news.create({
            data: {
                title,
                content,
                date: date ? new Date(date) : new Date(),
                imageUrl,
                source,
                category
            }
        });
        res.status(201).json(news);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to create news" });
    }
};

const deleteNews = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.news.delete({ where: { id } });
        res.json({ message: "News deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete news" });
    }
};

module.exports = { getNews, createNews, deleteNews };
