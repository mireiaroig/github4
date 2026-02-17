import { GoogleGenerativeAI } from "@google/generative-ai";
import { KNOWLEDGE_CHUNKS } from "../src/lib/knowledge";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";

// Load environment variables
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" }); // Fallback

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

if (!apiKey) {
    console.error("❌ Error: Missing GEMINI_API_KEY in .env.local or .env");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
// FIX 1: Use the correct model name found in listing
const model = genAI.getGenerativeModel({ model: "models/gemini-embedding-001" });

async function generateEmbeddings() {
    console.log(`🚀 Starting embedding generation for ${KNOWLEDGE_CHUNKS.length} chunks...`);

    const embeddings = [];

    for (const chunk of KNOWLEDGE_CHUNKS) {
        try {
            console.log(`🔹 Processing: ${chunk.id}`);

            // Rate limit protection
            await new Promise(r => setTimeout(r, 500));

            if (!chunk.text) {
                console.warn(`⚠️ Skipping chunk ${chunk.id}: No text content found.`);
                continue;
            }

            // FIX 2: Correct object syntax for text-embedding-004
            const result = await model.embedContent({
                content: { role: "user", parts: [{ text: chunk.text }] }
            });

            const embedding = result.embedding.values;

            embeddings.push({
                id: chunk.id,
                text: chunk.text,
                embedding
            });

        } catch (error: any) {
            console.error(`❌ Error embedding chunk ${chunk.id}:`, error);
        }
    }

    const outputPath = path.join(process.cwd(), "src", "lib", "embeddings.json");

    fs.writeFileSync(outputPath, JSON.stringify(embeddings, null, 2));

    console.log(`✅ Successfully generated ${embeddings.length} embeddings.`);
    console.log(`💾 Saved to: ${outputPath}`);
}

generateEmbeddings().catch(console.error);
