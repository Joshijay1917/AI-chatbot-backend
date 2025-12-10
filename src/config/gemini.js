import { GoogleGenAI } from "@google/genai";
import { ApiError } from "../utils/ApiError.js"

if (!process.env.GEMINI_API_KEY) {
    throw new ApiError("MISSING_API_KEY: Please set GEMINI_API_KEY in .env");
}

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const genAI = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

// const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-preview-09-2025" });

export { genAI }