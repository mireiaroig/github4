// src/lib/vectorStore.ts
import { GoogleGenerativeAI } from "@google/generative-ai";
import embeddingsData from "./embeddings.json"; // El fitxer que generarem ara

// Tipus per a TypeScript
interface EmbeddingChunk {
    id: string;
    text: string;
    embedding: number[];
}

const chunks: EmbeddingChunk[] = embeddingsData as EmbeddingChunk[];

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

// CANVI CLAU: El mateix model que a l'script!
const model = genAI.getGenerativeModel({ model: "models/gemini-embedding-001" });

// Funció matemàtica: Cosine Similarity
function cosineSimilarity(vecA: number[], vecB: number[]) {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
    }
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

export async function getRelevantContext(query: string): Promise<string> {
    try {
        // 1. Vectorialitzem la pregunta de l'usuari
        const result = await model.embedContent({
            content: { role: "user", parts: [{ text: query }] }
        });
        const queryEmbedding = result.embedding.values;

        // 2. Calculem similitud amb tots els trossos del manual
        const scoredChunks = chunks.map(chunk => ({
            ...chunk,
            score: cosineSimilarity(queryEmbedding, chunk.embedding)
        }));

        // 3. Ordenem i agafem el TOP 3 més rellevant
        const topChunks = scoredChunks
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);

        console.log(`[VECTOR] Top matches for "${query}":`);
        topChunks.forEach(c => console.log(` - ${c.id} (${(c.score * 100).toFixed(1)}%)`));

        // 4. Retornem només el text net
        return topChunks.map(c => c.text).join("\n\n---\n\n");

    } catch (error) {
        console.error("[VECTOR] Error calculating embeddings:", error);
        // Fallback: Si falla el vector, retornem un text genèric de seguretat
        return "Nota: No s'ha pogut accedir a la base de coneixement específica. Respon basant-te en sentit comú i demana consultar el coordinador.";
    }
}