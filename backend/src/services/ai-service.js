const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);

const model =  genAI.getGenerativeModel({
    model: "gemini-3.6-flash"
});

exports.generativeResponse = async (message) => { 
    
    const prompt = `
    You are Polaris
    
    Rules:
    - Explain concepts simply.
    - Help students learn.
    - Give examples
    - Break concepts into steps. 
    
    Student Question: ${message}
    `;

    try {
        const result = await model.generateContent(prompt);
        return result.response.text();

    } catch(error) {
        console.error(error);
        return "Sorry, Polaris is currently busy. Please try again in a few moments."
    }
};