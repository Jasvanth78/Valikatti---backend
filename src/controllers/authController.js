const prisma = require('../utils/prisma');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
    try {
        const { name, rasi, email } = req.body;
        const user = await prisma.user.create({
            data: {
                name,
                rasi,
                email,
                createdAt: new Date()
            }
        });

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);
        res.status(201).json({ user, token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await prisma.user.findFirst({
            where: { email }
        });

        if (!user) return res.status(404).json({ error: "User not found" });

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);
        res.json({ user, token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { register, login };
