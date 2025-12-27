const { generateTamilContent } = require('../services/geminiService');

const matchHoroscopes = async (req, res) => {
    try {
        const { male, female } = req.body;
        // male: { rasi, natchathiram }, female: { rasi, natchathiram }

        const prompt = `திருமண பொருத்தம்: 
        ஆண்: ராசி - ${male.rasi}, நட்சத்திரம் - ${male.natchathiram}.
        பெண்: ராசி - ${female.rasi}, நட்சத்திரம் - ${female.natchathiram}.
        இவர்களுக்கு இடையேயான பத்து பொருத்தங்கள் மற்றும் இணைப்பை பற்றிய ஒரு நேர்மறையான சுருக்கத்தை தமிழில் வழங்கவும்.`;

        const content = await generateTamilContent(prompt);
        res.json({ content });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { matchHoroscopes };
