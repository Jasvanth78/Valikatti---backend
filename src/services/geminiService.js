const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Fallback responses in Tamil
const fallbackResponses = {
  chat: "வணக்கம்! நான் தற்போது கிடைக்கவில்லை. தயவுசெய்து பின்னர் முயற்சிக்கவும். 🙏",
  rasi: "உங்கள் ராசி பலன் தற்போது கிடைக்கவில்லை. தயவுசெய்து பின்னர் முயற்சிக்கவும். 🌟",
  general: "தகவல் தற்போது கிடைக்கவில்லை. தயவுசெய்து பின்னர் முயற்சிக்கவும். ✨"
};

const generateTamilContent = async (prompt, type = 'general') => {
  try {
    if (!GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY not found, using fallback response");
      return fallbackResponses[type] || fallbackResponses.general;
    }

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    // Use stable model instead of experimental
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const systemPrompt = `You are an expert Tamil Astrologer. 
    Respond ONLY in simple, positive, and calm Tamil. 
    Avoid fear-based predictions. 
    Do not provide medical, legal, or financial advice. 
    Keep responses medium-length.
    
    User Request: ${prompt}`;

    console.log(`Generating content for type: ${type}`);
    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const text = response.text();
    console.log(`Generated ${text.length} characters`);
    return text;
  } catch (error) {
    console.error("Gemini AI Error:", error.message);
    console.error("Error details:", error);
    // Return fallback instead of throwing error
    return fallbackResponses[type] || fallbackResponses.general;
  }
};

module.exports = { generateTamilContent };
