
"use client";

import { useEffect, useRef, useState } from "react";
import {
    X,
    HeartPulse,
    MessageCircle,
    ArrowUp,
    LoaderCircle,
    Bot,
    Plus,
    Sparkles,
    Minimize2,
} from "lucide-react";

type Message = {
    id: string;
    role: "user" | "assistant";
    content: string;
};

const welcomeMessage: Message = {
    id: "welcome",
    role: "assistant",
    content:
        "سلام! 🌷 من دستیار هوشمند مادر هستم. درباره بارداری، تغذیه، ولادت، شیردهی و مراقبت از نوزاد هر پرسشی دارید، بپرسید.",
};

const suggestions = [
    "مراقبت‌های دوران بارداری",
    "تغذیه سالم مادر",
    "علایم خطر بارداری",
];

export default function FloatingAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "end",
            });
        }
    }, [messages, loading, isOpen]);

    async function sendMessage(text?: string) {
        const question = (text ?? input).trim();

        if (!question || loading) return;

        const userMessage: Message = {
            id: crypto.randomUUID(),
            role: "user",
            content: question,
        };

        const updatedMessages = [...messages, userMessage];

        setMessages(updatedMessages);
        setInput("");
        setLoading(true);

        try {
            const response = await fetch("/api/ai-assistant", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    messages: updatedMessages
                        .filter((message) => message.id !== "welcome")
                        .map(({ role, content }) => ({
                            role,
                            content,
                        })),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "دریافت پاسخ با مشکل مواجه شد."
                );
            }

            if (
                typeof data.answer !== "string" ||
                !data.answer.trim()
            ) {
                throw new Error("پاسخ معتبری دریافت نشد.");
            }

            setMessages((current) => [
                ...current,
                {
                    id: crypto.randomUUID(),
                    role: "assistant",
                    content: data.answer,
                },
            ]);
        } catch (error) {
            setMessages((current) => [
                ...current,
                {
                    id: crypto.randomUUID(),
                    role: "assistant",
                    content:
                        error instanceof Error
                            ? error.message
                            : "ارتباط با دستیار برقرار نشد. لطفاً دوباره تلاش کنید.",
                },
            ]);
        } finally {
            setLoading(false);
            textareaRef.current?.focus();
        }
    }

    function startNewChat() {
        setMessages([welcomeMessage]);
        setInput("");
        textareaRef.current?.focus();
    }

    return (
        <div dir="rtl" className="fixed bottom-5 right-5 z-[100]">

            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 flex h-[min(580px,calc(100dvh-110px))] w-[calc(100vw-40px)] max-w-[390px] flex-col overflow-hidden rounded-[26px] border border-[#AFA0C8]/30 bg-white shadow-[0_15px_60px_rgba(48,43,54,0.18)]">

                    {/* Header */}
                    <div className="flex items-center justify-between bg-[#62527A] px-4 py-4 text-white">
                        <div className="flex items-center gap-3">
                            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                                <HeartPulse size={23} />
                                <span className="absolute -bottom-1 -left-1 h-3 w-3 rounded-full border-2 border-[#62527A] bg-[#9EB7A5]" />
                            </div>

                            <div>
                                <h3 className="text-sm font-extrabold">
                                    دستیار هوشمند مادر
                                </h3>
                                <p className="mt-1 text-[10px] text-white/75">
                                    همراه سلامت مادر و کودک
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                onClick={startNewChat}
                                aria-label="گفت‌وگوی جدید"
                                title="گفت‌وگوی جدید"
                                className="flex h-9 w-9 items-center justify-center rounded-xl text-white/80 transition hover:bg-white/15 hover:text-white"
                            >
                                <Plus size={19} />
                            </button>

                            <button
                                onClick={() => setIsOpen(false)}
                                aria-label="بستن چت"
                                className="flex h-9 w-9 items-center justify-center rounded-xl text-white/80 transition hover:bg-white/15 hover:text-white"
                            >
                                <Minimize2 size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 space-y-4 overflow-y-auto bg-[#FBF9F6] px-3 py-4 sm:px-4">

                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex items-start gap-2 ${message.role === "user"
                                        ? "flex-row-reverse"
                                        : "flex-row"
                                    }`}
                            >
                                <div
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${message.role === "user"
                                            ? "bg-[#AFA0C8]/30 text-[#62527A]"
                                            : "bg-[#62527A] text-white"
                                        }`}
                                >
                                    {message.role === "user" ? (
                                        <MessageCircle size={16} />
                                    ) : (
                                        <Bot size={17} />
                                    )}
                                </div>

                                <div
                                    className={`max-w-[85%] rounded-2xl px-3.5 py-3 ${message.role === "user"
                                            ? "rounded-tl-sm bg-[#62527A] text-white"
                                            : "rounded-tr-sm border border-[#AFA0C8]/20 bg-white text-[#302B36]"
                                        }`}
                                >
                                    <p className="whitespace-pre-wrap text-xs leading-7">
                                        {message.content}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {/* Suggestions */}
                        {messages.length === 1 && !loading && (
                            <div className="mr-10 space-y-2 pt-2">
                                <p className="text-[10px] font-bold text-[#302B36]/45">
                                    می‌توانید از این موضوعات شروع کنید:
                                </p>

                                {suggestions.map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        onClick={() => sendMessage(suggestion)}
                                        className="block w-full rounded-xl border border-[#AFA0C8]/25 bg-white px-3 py-2.5 text-right text-[11px] text-[#62527A] transition hover:border-[#62527A]/50 hover:bg-[#62527A]/5"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Loading */}
                        {loading && (
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#62527A] text-white">
                                    <Bot size={17} />
                                </div>

                                <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-3 text-[11px] text-[#302B36]/55">
                                    <LoaderCircle
                                        size={15}
                                        className="animate-spin text-[#62527A]"
                                    />
                                    در حال آماده‌سازی پاسخ...
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="border-t border-[#AFA0C8]/20 bg-white p-3">
                        <form
                            onSubmit={(event) => {
                                event.preventDefault();
                                sendMessage();
                            }}
                            className="flex items-end gap-2 rounded-2xl border border-[#AFA0C8]/35 bg-[#FBF9F6] p-1.5 focus-within:border-[#62527A]/60"
                        >
                            <textarea
                                ref={textareaRef}
                                value={input}
                                onChange={(event) =>
                                    setInput(event.target.value)
                                }
                                onKeyDown={(event) => {
                                    if (
                                        event.key === "Enter" &&
                                        !event.shiftKey
                                    ) {
                                        event.preventDefault();
                                        sendMessage();
                                    }
                                }}
                                rows={1}
                                placeholder="پیام خود را بنویسید..."
                                className="max-h-24 min-h-10 flex-1 resize-none bg-transparent px-2 py-2.5 text-xs leading-6 text-[#302B36] outline-none placeholder:text-[#302B36]/40"
                            />

                            <button
                                type="submit"
                                disabled={!input.trim() || loading}
                                aria-label="ارسال پیام"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#62527A] text-white transition hover:bg-[#514265] disabled:opacity-40"
                            >
                                {loading ? (
                                    <LoaderCircle
                                        size={18}
                                        className="animate-spin"
                                    />
                                ) : (
                                    <ArrowUp size={19} />
                                )}
                            </button>
                        </form>

                        <p className="mt-2 text-center text-[9px] leading-5 text-[#302B36]/40">
                            معلومات این دستیار جنبه آموزشی دارد و جایگزین داکتر نیست.
                        </p>
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={() => setIsOpen((current) => !current)}
                aria-label={
                    isOpen
                        ? "بستن دستیار هوشمند"
                        : "باز کردن دستیار هوشمند مادر"
                }
                className="group relative flex h-[62px] w-[62px] items-center justify-center rounded-full bg-[#62527A] text-white shadow-[0_8px_28px_rgba(98,82,122,0.35)] transition duration-300 hover:-translate-y-1 hover:bg-[#514265] hover:shadow-[0_12px_35px_rgba(98,82,122,0.4)]"
            >
                {isOpen ? (
                    <X size={27} />
                ) : (
                    <>
                        <HeartPulse size={28} />
                        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#9EB7A5]" />
                    </>
                )}
            </button>

            {!isOpen && (
                <div className="pointer-events-none absolute bottom-3 right-[74px] w-max rounded-xl border border-[#AFA0C8]/20 bg-white px-3 py-2 text-[11px] font-bold text-[#62527A] opacity-0 shadow-lg transition group-hover:opacity-100">
                    از دستیار مادر بپرسید
                </div>
            )}
        </div>
    );
}
