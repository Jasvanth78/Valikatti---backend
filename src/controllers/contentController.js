const prisma = require('../utils/prisma');
const { ObjectId } = require('mongodb'); // Keep for ID validation if needed, though Prisma handles it.

const getStories = async (req, res) => {
    try {
        const stories = await prisma.story.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(stories);
    } catch (error) {
        console.error("getStories Error:", error);
        res.status(500).json({ error: error.message });
    }
};

const addStory = async (req, res) => {
    try {
        const { title, content, category } = req.body;
        const story = await prisma.story.create({
            data: { title, content, category }
        });
        res.json(story);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getTips = async (req, res) => {
    try {
        const tips = await prisma.tip.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(tips);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const addTip = async (req, res) => {
    try {
        const { title, content, type } = req.body;
        const tip = await prisma.tip.create({
            data: { title, content, type }
        });
        res.json(tip);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getFeatures = async (req, res) => {
    try {
        const features = await prisma.feature.findMany({
            orderBy: { order: 'asc' }
        });
        // Map 'name' to 'label' for Flutter app compatibility
        const mappedFeatures = features.map(f => ({
            ...f,
            label: f.name
        }));
        res.json(mappedFeatures);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateFeature = async (req, res) => {
    try {
        const { id } = req.params;
        const { isActive } = req.body;
        const feature = await prisma.feature.update({
            where: { id },
            data: { isActive }
        });
        res.json({ message: "Feature updated", feature });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteStory = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.story.delete({
            where: { id }
        });
        res.json({ message: "Story deleted successfully" });
    } catch (error) {
        console.error("deleteStory Error:", error);
        res.status(500).json({ error: error.message });
    }
};

const deleteTip = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.tip.delete({
            where: { id }
        });
        res.json({ message: "Tip deleted successfully" });
    } catch (error) {
        console.error("deleteTip Error:", error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getStories, addStory, deleteStory, getTips, addTip, deleteTip, getFeatures, updateFeature };
