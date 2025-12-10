import { genAI } from "../config/gemini.js"
import { ApiError } from "../utils/ApiError.js";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const generateResponse = async (prompt) => {
    const maxRetries = 3;

    for (let i = 0; i < maxRetries; i++) {
        try {
            const result = await genAI.models.generateContent({
                model: 'gemini-2.5-flash-preview-09-2025',
                contents: prompt
            });
            // const response = await result.response;
            return result.text;
        } catch (error) {
            console.log("Error:", error);
            // Check for Overloaded (503) error
            if (error.response?.status === 503 || error.message.includes("503")) {
                console.warn(`Attempt ${i + 1} failed (Model Overloaded). Retrying...`);
                // Exponential backoff: Wait 1s, then 2s, then 4s
                await delay(1000 * Math.pow(2, i));
            } else {
                // If it's a real error (like bad API key), crash immediately
                throw new ApiError("Failed to call gemini!!" + error.message);
            }
        }
    }
    throw new ApiError("Service Unavailable: Gemini is too busy right now.");
}

export default generateResponse