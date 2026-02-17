import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

if (!apiKey) {
    console.error("❌ No API Key found");
    process.exit(1);
}

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

async function listModels() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        console.log("--- AVAILABLE MODELS ---");
        // Filter for embedding models
        const embeddings = (data.models || []).filter((m: any) => m.name.includes("embedding"));
        console.log(JSON.stringify(embeddings, null, 2));

        console.log("\n--- ALL MODEL NAMES ---");
        data.models.forEach((m: any) => console.log(m.name));

    } catch (error) {
        console.error("Error listing models:", error);
    }
}

listModels();
