"use server";

import { getModel } from "@/lib/gemini";
import { getRelevantContext } from "@/lib/vectorStore"; // <-- Changed to Vector Store
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function sendMessage(conversationId: string, content: string) {
    // 1. Verificació d'usuari (Seguretat)
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
        throw new Error("No s'ha trobat email a la sessió. Torna a fer login.");
    }

    const dbUser = await prisma.user.findUnique({
        where: { email: session.user.email }
    });

    if (!dbUser) {
        throw new Error("Usuari no trobat a la base de dades.");
    }

    const userId = dbUser.id;
    let chatId = conversationId;

    // 2. Gestió de nova conversa
    if (chatId === "new") {
        const newConv = await prisma.conversation.create({
            data: {
                userId: userId,
                title: content.substring(0, 30) + (content.length > 30 ? "..." : ""),
            },
        });
        chatId = newConv.id;
    } else {
        // Si la conversa ja existeix, actualitzem la data
        await prisma.conversation.update({
            where: { id: chatId },
            data: { updatedAt: new Date() },
        });
    }

    // 3. Recuperar historial (LIMITAT per estalviar tokens)
    // OPTIMIZATION: Reduced from -10 to -4 to prevent Google Gemini 429 Rate Limits
    const history = await prisma.message.findMany({
        where: { conversationId: chatId },
        orderBy: { createdAt: "asc" },
        take: -2,
    });

    // 4. LÒGICA OPTIMITZADA (RAG - Vector Search)
    // En lloc de carregar tot el manual, busquem vectors semàntics
    const relevantContext = await getRelevantContext(content);
    console.log(`[RAG] User Query: "${content}"`);
    console.log(`[RAG] Retrieved Context Length: ${relevantContext.length} chars`);

    // 5. Inicialitzem el model amb aquest context específic
    const model = getModel(relevantContext);

    // 6. Iniciem el xat amb l'historial previ
    const chat = model.startChat({
        history: history.map((msg) => ({
            role: msg.role === "assistant" ? "model" : "user", // "assistant" a la DB -> "model" a l'API
            parts: [{ text: msg.content }],
        })),
    });

    // 7. Enviem el missatge i esperem resposta
    // Helper: Delay utility
    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    // 7. Enviem el missatge i esperem resposta (AMB RETRY LOOP)
    let responseText = "";

    try {
        let attempts = 0;
        const maxAttempts = 3;

        while (true) {
            try {
                const result = await chat.sendMessage(content);
                responseText = result.response.text();
                break; // Èxit, sortim del bucle
            } catch (apiError: any) {
                attempts++;
                const isRateLimit = apiError.message?.includes("429") || apiError.message?.includes("Resource exhausted");

                if (isRateLimit && attempts < maxAttempts) {
                    const waitTime = 2000 * attempts;
                    console.warn(`[Gemini] Rate limit hit. Retrying in ${waitTime}ms (Attempt ${attempts}/${maxAttempts})...`);
                    await delay(waitTime);
                    continue;
                }
                // Si no és Error 429 o ja hem fet tots els intents, llancem l'error
                throw apiError;
            }
        }

        // 8. Guardem a la base de dades
        // Guardem missatge usuari
        await prisma.message.create({
            data: { conversationId: chatId, role: "user", content },
        });

        // Guardem resposta assistent
        await prisma.message.create({
            data: { conversationId: chatId, role: "assistant", content: responseText },
        });

        return { text: responseText, chatId };

    } catch (error: any) {
        console.error("Error Gemini:", error);

        // Gestió d'errors amigable
        if (error.message?.includes("429") || error.message?.includes("Resource exhausted")) {
            return { text: "Estic rebent massa consultes de cop. Torna-ho a provar en uns segons.", chatId };
        }
        throw new Error("Error connectant amb l'assistent.");
    }
}

export async function deleteConversation(id: string) {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) throw new Error("Unauthorized");

    const dbUser = await prisma.user.findUnique({
        where: { email: session.user.email }
    });

    const conv = await prisma.conversation.findUnique({
        where: { id },
    });

    if (!conv || conv.userId !== dbUser?.id) {
        throw new Error("No tens permís o no existeix.");
    }

    // Primer esborrem els missatges (relació)
    await prisma.message.deleteMany({
        where: { conversationId: id },
    });

    // Després la conversa
    await prisma.conversation.delete({
        where: { id },
    });
}