"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { sendMessage } from "@/app/actions/chat";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Message {
    role: "user" | "assistant";
    content: string;
}

export default function ChatMain({ initialMessages = [], conversationId }: { initialMessages?: Message[], conversationId?: string }) {
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage: Message = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setLoading(true);

        try {
            const result = await sendMessage(conversationId || "new", input);
            setMessages((prev) => [...prev, { role: "assistant", content: result.text }]);

            // Si era un xat nou, redirigim a la URL del xat persistent
            if (!conversationId && result.chatId) {
                router.push(`/chat/${result.chatId}`);
            }
        } catch (error) {
            console.error(error);
            setMessages((prev) => [...prev, { role: "assistant", content: "S'ha produït un error al processar la teva sol·licitud." }]);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="flex-1 flex flex-col h-screen bg-white">
            <div className="flex-1 overflow-y-auto px-4 py-8">
                <div className="max-w-2xl mx-auto space-y-6">
                    {messages.length === 0 && (
                        <div className="text-center py-20 space-y-4">
                            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto text-slate-400">
                                <Bot size={24} />
                            </div>
                            <h2 className="text-2xl font-semibold text-slate-800">Com et puc ajudar avui?</h2>
                            <p className="text-slate-500 max-w-sm mx-auto">Pregunta'm qualsevol dubte sobre els procediments logístics d'Ignite Serious Play.</p>
                        </div>
                    )}

                    {messages.map((msg, i) => (
                        <div key={i} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${msg.role === "user" ? "bg-slate-900 text-white" : "text-white"}`} style={msg.role === "assistant" ? { backgroundColor: "var(--primary)" } : {}}>
                                {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                            </div>

                            <div className={`max-w-[85%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm
                                ${msg.role === "user"
                                    ? "bg-slate-100 text-slate-900 rounded-tr-sm"
                                    : "bg-white border border-slate-100 text-slate-800 rounded-tl-sm"
                                }`}>

                                {msg.role === "user" ? (
                                    <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                                ) : (
                                    <div className="prose prose-sm prose-slate max-w-none break-words
                                        prose-p:leading-7 prose-p:mb-3 last:prose-p:mb-0
                                        prose-ul:my-2 prose-li:my-0.5
                                        prose-headings:font-semibold prose-headings:text-slate-900 prose-headings:mt-4 prose-headings:mb-2
                                        prose-strong:font-semibold prose-strong:text-slate-900
                                        prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
                                        ">
                                        <ReactMarkdown
                                            remarkPlugins={[remarkGfm]}
                                            components={{
                                                a: ({ node, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer" />
                                            }}
                                        >
                                            {msg.content}
                                        </ReactMarkdown>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            <div className="p-4 bg-white border-t border-slate-100">
                <form onSubmit={handleSend} className="max-w-2xl mx-auto relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Escriu la teva consulta..."
                        className="w-full pl-4 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        disabled={loading || !input.trim()}
                        className="absolute right-2 top-1.5 p-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all disabled:opacity-50"
                    >
                        <Send size={18} />
                    </button>
                </form>
                <p className="text-[10px] text-center text-slate-400 mt-3">
                    Ignite Logistics AI pot cometre errors. Consulta sempre el manual oficial.
                </p>
            </div>
        </div>
    );
}
