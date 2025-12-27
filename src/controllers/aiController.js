const { generateTamilContent } = require('../services/geminiService');

const getDailyRasiPalan = async (req, res) => {
    try {
        const { rasi } = req.body;
        if (!rasi) {
            return res.status(400).json({ error: "Rasi is required" });
        }
        const prompt = `இன்றைய ${rasi} ராசி பலன் என்ன? நேர்மறையாகவும் எளிமையாகவும் விளக்கவும்.`;
        const content = await generateTamilContent(prompt, 'rasi');
        res.json({ rasi, content });
    } catch (error) {
        console.error("Rasi palan error:", error);
        res.status(500).json({
            error: error.message,
            content: "உங்கள் ராசி பலன் தற்போது கிடைக்கவில்லை. 🌟"
        });
    }
};

const chatWithAI = async (req, res) => {
    try {
        const { question } = req.body;
        if (!question) {
            return res.status(400).json({ error: "Question is required" });
        }

        console.log(`Chat request received: ${question.substring(0, 50)}...`);
        const content = await generateTamilContent(question, 'chat');
        console.log(`Chat response generated: ${content.substring(0, 50)}...`);

        // Always return 200 with response, never throw
        res.json({ response: content });
    } catch (error) {
        console.error("Chat error:", error);
        // Even if everything fails, return a friendly Tamil message
        res.json({
            response: "வணக்கம்! நான் தற்போது கிடைக்கவில்லை. தயவுசெய்து பின்னர் முயற்சிக்கவும். 🙏"
        });
    }
};

const getGowriPanchangam = async (req, res) => {
    try {
        const prompt = `இன்றைய (${new Date().toLocaleDateString()}) கௌரி பஞ்சாங்க விபரங்களை தெளிவாகவும் தமிழ் மொழியில் வழங்கவும்.`;
        const content = await generateTamilContent(prompt);
        res.json({ content });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getTransitResults = async (req, res) => {
    try {
        const { rasi, planet } = req.body;
        const prompt = `${rasi} ராசிக்காரர்களுக்கு ${planet} பெயர்ச்சி பலன்களை தமிழில் வழங்கவும்.`;
        const content = await generateTamilContent(prompt);
        res.json({ content });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getSpiritualInfo = async (req, res) => {
    try {
        const { type } = req.params;
        const prompt = `${type} குறித்த ஒரு பயனுள்ள தகவலை தமிழில் வழங்கவும்.`;
        const content = await generateTamilContent(prompt);
        res.json({ content });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getDailyRasiPalan,
    chatWithAI,
    getGowriPanchangam,
    getTransitResults,
    getSpiritualInfo
};
