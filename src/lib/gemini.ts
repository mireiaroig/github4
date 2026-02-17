// src/lib/gemini.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export const getModel = (dynamicContext: string) => {
    return genAI.getGenerativeModel({
        // Provem el model estàndard 2.0
        model: "gemini-2.0-flash",
        systemInstruction: {
            role: "system",
            parts: [{ text: dynamicContext }]
        },
        generationConfig: {
            maxOutputTokens: 1000, // Limitem la sortida per no gastar quota
            temperature: 0.7,
        },
    });
};