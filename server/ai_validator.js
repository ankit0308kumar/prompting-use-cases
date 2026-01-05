const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "YOUR_API_KEY");
const model = genAI.getGenerativeModel({
    model: "gemini-1.5-pro",
    systemInstruction: `You are a Senior Fraud Investigator. Analyze the provided transaction against historical patterns. Look specifically for "Unknown Unknown" vectors like social engineering language in memo fields or inconsistent device context. Provide a JSON response: {confidence_score: 0-1, status: "BLOCK/ALLOW/MFA", reasoning: "string"}.`
});

async function validateTransaction(tx, history) {
    const prompt = `
    CURRENT TRANSACTION: ${JSON.stringify(tx)}
    HISTORY: ${JSON.stringify(history)}
    
    Is this fraudulent?
    `;

    try {
        const result = await model.generateContent(prompt);
        const text = result.response.text();
        const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanJson);
    } catch (err) {
        console.error('Gemini Error:', err);
        return {
            confidence_score: 0.5,
            status: "MFA",
            reasoning: "Automated engine experienced a timeout. Context validation requires manual review."
        };
    }
}

module.exports = { validateTransaction };
