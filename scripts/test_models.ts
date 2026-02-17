import { GoogleGenerativeAI } from "@google/generative-ai";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
if (!apiKey) { console.error("No API Key"); process.exit(1); }

const genAI = new GoogleGenerativeAI(apiKey);

async function testModel(modelName: string, payload: any, label: string) {
    console.log(`\n--- Testing ${modelName} [${label}] ---`);
    try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.embedContent(payload);
        console.log(`✅ SUCCESS! Embedding length: ${result.embedding.values.length}`);
        return true;
    } catch (e: any) {
        console.log(`❌ FAILED: ${e.message}`);
        return false;
    }
}

async function run() {
    // Test 1: embedding-001 (Simple string)
    await testModel("embedding-001", "Hello world", "Simple String");

    // Test 2: embedding-001 (Structured)
    await testModel("embedding-001", { content: { role: "user", parts: [{ text: "Hello" }] } }, "Structured+Role");

    // Test 3: text-embedding-004 (Simple string)
    await testModel("text-embedding-004", "Hello world", "Simple String");

    // Test 4: text-embedding-004 (Structured)
    await testModel("text-embedding-004", { content: { role: "user", parts: [{ text: "Hello" }] } }, "Structured+Role");

    // Test 5: models/text-embedding-004 (Structured)
    await testModel("models/text-embedding-004", { content: { role: "user", parts: [{ text: "Hello" }] } }, "models/ Prefix");
}

run();
