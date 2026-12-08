
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowUp,
    Bot,
    Heart,
    HeartPulse,
    Baby,
    Apple,
    Plus,
    Sparkles,
    Stethoscope,
    UserRound,
    LoaderCircle,
    ShieldCheck,
    MessageCircle,
    Clock3,
    Leaf,
} from "lucide-react";

type Message = {
    id: string;
    role: "user" | "assistant";
    content: string;
};

const suggestions = [
    {
        title: "مراقبت‌های بارداری",
        description: "راهنمای مراقبت در دوران بارداری",
        question: "در دوران بارداری چه مراقبت‌هایی ضروری است؟",
        icon: HeartPulse,
    },
    {
        title: "تغذیه سالم",
        description: "غذاهای مفید برای مادر و کودک",
        question: "در دوران بارداری چه غذاهایی برای مادر مفید است؟",
        icon: Apple,
    },
    {
        title: "علایم خطر",
        description: "شناخت نشانه‌های هشداردهنده",
        question: "کدام علایم در دوران بارداری خطرناک هستند؟",
        icon: Stethoscope,
    },
    {
        title: "مراقبت از نوزاد",
        description: "آشنایی با مراقبت‌های روزهای اول",
        question: "در روزهای اول پس از تولد چگونه از نوزاد مراقبت کنم؟",
        icon: Baby,
    },
];

const initialMessage: Message = {
    id: "welcome",
    role: "assistant",
    content:
        "سلام! خوش آمدید 🌷\nمن دستیار هوشمند مادر هستم. می‌توانید درباره بارداری، تغذیه، ولادت، شیردهی و مراقبت از نوزاد سؤال کنید.\n\nچطور می‌توانم امروز به شما کمک کنم؟",
};

export default function AIAssistantPage() {
    const [messages, setMessages] = useState<Message[]>([initialMessage]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end",
        });
    }, [messages, loading]);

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

            if (typeof data.answer !== "string" || !data.answer.trim()) {
                throw new Error("پاسخ معتبری دریافت نشد. لطفاً دوباره تلاش کنید.");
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
                            : "ارتباط با دستیار هوشمند ناموفق بود. لطفاً دوباره تلاش کنید.",
                },
            ]);
        } finally {
            setLoading(false);
            textareaRef.current?.focus();
        }
    }

    function startNewChat() {
        setMessages([initialMessage]);
        setInput("");
        textareaRef.current?.focus();
    }

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] text-[#302B36]"
        >
            <div className="mx-auto flex min-h-screen max-w-[1500px] flex-col px-3 py-4 sm:px-6 sm:py-6 lg:px-8">

                {/* Header */}
                <header className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#AFA0C8]/20 bg-white px-4 py-4 shadow-[0_4px_20px_rgba(48,43,54,0.03)] sm:px-6">
                    <div className="flex items-center gap-3">
                        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#62527A] text-white shadow-md shadow-[#62527A]/15">
                            <HeartPulse size={25} />
                            <span className="absolute -bottom-1 -left-1 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-[#9EB7A5]" />
                        </div>

                        <div>
                            <h1 className="text-base font-extrabold text-[#302B36] sm:text-lg">
                                دستیار هوشمند مادر
                            </h1>
                            <div className="mt-1 flex items-center gap-1.5 text-xs text-[#302B36]/50">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#9EB7A5]" />
                                همراه آگاهی و سلامت مادر و کودک
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={startNewChat}
                            className="flex items-center gap-2 rounded-xl border border-[#AFA0C8]/30 bg-[#FBF9F6] px-3 py-2.5 text-xs font-bold text-[#62527A] transition hover:border-[#62527A]/50 hover:bg-[#62527A]/5 sm:px-4 sm:text-sm"
                        >
                            <Plus size={17} />
                            گفت‌وگوی جدید
                        </button>

                        <Link
                            href="/"
                            aria-label="بازگشت به صفحه اصلی"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#AFA0C8]/30 bg-white text-[#62527A] transition hover:bg-[#62527A]/5"
                        >
                            <ArrowLeft size={18} />
                        </Link>
                    </div>
                </header>

                {/* Main Chat Layout */}
                <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_290px]">

                    {/* Chat Panel */}
                    <section className="flex min-h-[650px] flex-col overflow-hidden rounded-[28px] border border-[#AFA0C8]/25 bg-white shadow-[0_8px_35px_rgba(48,43,54,0.045)] lg:min-h-[750px]">

                        {/* Chat Header */}
                        <div className="flex items-center justify-between border-b border-[#AFA0C8]/20 px-4 py-4 sm:px-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#62527A]/10 text-[#62527A]">
                                    <Bot size={21} />
                                </div>

                                <div>
                                    <h2 className="text-sm font-extrabold text-[#302B36]">
                                        مشاور هوشمند مادر
                                    </h2>
                                    <p className="mt-1 text-[11px] text-[#302B36]/45">
                                        پاسخ‌گوی پرسش‌های آموزشی شما
                                    </p>
                                </div>
                            </div>

                            <div className="hidden items-center gap-2 rounded-full bg-[#9EB7A5]/15 px-3 py-2 text-[11px] font-bold text-[#587360] sm:flex">
                                <ShieldCheck size={14} />
                                محیط آگاهی صحی
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto bg-[#FBF9F6]/50 px-4 py-6 sm:px-7 sm:py-8">

                            {/* Welcome Screen */}
                            {messages.length === 1 && (
                                <div className="mx-auto flex max-w-2xl flex-col items-center py-7 text-center sm:py-12">
                                    <div className="relative flex h-20 w-20 items-center justify-center rounded-[28px] bg-[#62527A]/10 text-[#62527A]">
                                        <Sparkles size={35} />
                                        <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#9EB7A5] text-white">
                                            <Heart size={14} />
                                        </span>
                                    </div>

                                    <span className="mt-6 rounded-full bg-[#AFA0C8]/15 px-4 py-1.5 text-[11px] font-bold text-[#62527A]">
                                        همراه هوشمند شما
                                    </span>

                                    <h2 className="mt-4 text-2xl font-black text-[#302B36] sm:text-3xl">
                                        چطور می‌توانم کمک‌تان کنم؟
                                    </h2>

                                    <p className="mt-3 max-w-md text-sm leading-8 text-[#302B36]/55">
                                        هر پرسشی درباره سلامت مادر، دوران بارداری
                                        و مراقبت از کودک دارید، با من در میان بگذارید.
                                    </p>

                                    <div className="mt-9 grid w-full grid-cols-1 gap-3 text-right sm:grid-cols-2">
                                        {suggestions.map((item) => {
                                            const Icon = item.icon;

                                            return (
                                                <button
                                                    key={item.title}
                                                    onClick={() =>
                                                        sendMessage(item.question)
                                                    }
                                                    disabled={loading}
                                                    className="group flex min-h-[100px] items-center gap-3 rounded-2xl border border-[#AFA0C8]/25 bg-white p-4 text-right transition duration-200 hover:-translate-y-0.5 hover:border-[#62527A]/40 hover:shadow-[0_8px_20px_rgba(98,82,122,0.07)] disabled:opacity-50"
                                                >
                                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#62527A]/10 text-[#62527A] transition group-hover:bg-[#62527A] group-hover:text-white">
                                                        <Icon size={22} />
                                                    </span>

                                                    <span className="min-w-0 flex-1">
                                                        <span className="block text-sm font-extrabold text-[#302B36]">
                                                            {item.title}
                                                        </span>
                                                        <span className="mt-1.5 block text-xs leading-6 text-[#302B36]/50">
                                                            {item.description}
                                                        </span>
                                                    </span>

                                                    <ArrowLeft
                                                        size={16}
                                                        className="shrink-0 text-[#AFA0C8] transition group-hover:-translate-x-1 group-hover:text-[#62527A]"
                                                    />
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Conversation Messages */}
                            <div className="mx-auto flex max-w-3xl flex-col gap-6">
                                {messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex items-start gap-3 ${message.role === "user"
                                                ? "flex-row-reverse"
                                                : "flex-row"
                                            }`}
                                    >
                                        <div
                                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${message.role === "user"
                                                    ? "bg-[#AFA0C8]/25 text-[#62527A]"
                                                    : "bg-[#62527A] text-white"
                                                }`}
                                        >
                                            {message.role === "user" ? (
                                                <UserRound size={18} />
                                            ) : (
                                                <HeartPulse size={18} />
                                            )}
                                        </div>

                                        <div
                                            className={`max-w-[88%] rounded-2xl px-4 py-3.5 sm:max-w-[78%] ${message.role === "user"
                                                    ? "rounded-tl-sm bg-[#62527A] text-white"
                                                    : "rounded-tr-sm border border-[#AFA0C8]/20 bg-white text-[#302B36] shadow-[0_3px_12px_rgba(48,43,54,0.025)]"
                                                }`}
                                        >
                                            <p className="whitespace-pre-wrap text-sm leading-8">
                                                {message.content}
                                            </p>
                                        </div>
                                    </div>
                                ))}

                                {/* Loading Indicator */}
                                {loading && (
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#62527A] text-white">
                                            <HeartPulse size={18} />
                                        </div>

                                        <div className="flex items-center gap-3 rounded-2xl rounded-tr-sm border border-[#AFA0C8]/20 bg-white px-5 py-4 text-xs text-[#302B36]/55 shadow-sm">
                                            <LoaderCircle
                                                size={17}
                                                className="animate-spin text-[#62527A]"
                                            />
                                            دستیار در حال آماده‌سازی پاسخ است...
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Message Input */}
                        <div className="border-t border-[#AFA0C8]/20 bg-white p-3 sm:p-5">
                            <div className="mx-auto max-w-3xl">
                                <form
                                    onSubmit={(event) => {
                                        event.preventDefault();
                                        sendMessage();
                                    }}
                                    className="flex items-end gap-2 rounded-2xl border border-[#AFA0C8]/35 bg-[#FBF9F6] p-2 transition focus-within:border-[#62527A]/60 focus-within:ring-4 focus-within:ring-[#62527A]/5"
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
                                        placeholder="سؤال خود را اینجا بنویسید..."
                                        className="max-h-36 min-h-12 flex-1 resize-none bg-transparent px-3 py-3.5 text-sm leading-6 text-[#302B36] outline-none placeholder:text-[#302B36]/35"
                                    />

                                    <button
                                        type="submit"
                                        disabled={!input.trim() || loading}
                                        aria-label="ارسال پیام"
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#62527A] text-white shadow-sm transition hover:bg-[#514265] disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        {loading ? (
                                            <LoaderCircle
                                                size={20}
                                                className="animate-spin"
                                            />
                                        ) : (
                                            <ArrowUp size={22} />
                                        )}
                                    </button>
                                </form>

                                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                                    <p className="text-[10px] leading-5 text-[#302B36]/40">
                                        برای رفتن به خط بعدی از Shift + Enter استفاده کنید.
                                    </p>

                                    <p className="flex items-center gap-1 text-[10px] text-[#302B36]/40">
                                        <Heart size={11} className="text-[#AFA0C8]" />
                                        همراه سلامت مادر و کودک
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Information Sidebar */}
                    <aside className="flex flex-col gap-4">

                        {/* Assistant Info */}
                        <div className="rounded-3xl border border-[#AFA0C8]/20 bg-white p-5 shadow-[0_4px_18px_rgba(48,43,54,0.025)]">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#62527A]/10 text-[#62527A]">
                                    <HeartPulse size={23} />
                                </div>

                                <div>
                                    <h3 className="text-sm font-extrabold text-[#302B36]">
                                        درباره دستیار مادر
                                    </h3>
                                    <p className="mt-1 text-[11px] text-[#302B36]/45">
                                        همراه آگاهی و آموزش
                                    </p>
                                </div>
                            </div>

                            <p className="mt-4 text-xs leading-7 text-[#302B36]/60">
                                دستیار هوشمند مادر برای ارائه معلومات آموزشی
                                درباره بارداری، سلامت مادر، تغذیه، شیردهی
                                و مراقبت از نوزاد طراحی شده است.
                            </p>
                        </div>

                        {/* Topics */}
                        <div className="rounded-3xl border border-[#AFA0C8]/20 bg-white p-5">
                            <h3 className="text-sm font-extrabold text-[#302B36]">
                                موضوعات قابل پرسش
                            </h3>

                            <div className="mt-4 space-y-3">
                                {[
                                    { icon: HeartPulse, title: "سلامت و بارداری" },
                                    { icon: Apple, title: "تغذیه مادر" },
                                    { icon: Baby, title: "مراقبت از نوزاد" },
                                    { icon: Leaf, title: "شیردهی و تغذیه کودک" },
                                    { icon: MessageCircle, title: "پرسش‌های آموزشی" },
                                ].map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.title}
                                            className="flex items-center gap-3 text-xs text-[#302B36]/65"
                                        >
                                            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#62527A]/8 text-[#62527A]">
                                                <Icon size={16} />
                                            </span>
                                            {item.title}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Safety Notice */}
                        <div className="rounded-3xl border border-[#9EB7A5]/35 bg-[#9EB7A5]/10 p-5">
                            <div className="flex items-center gap-2 text-[#587360]">
                                <ShieldCheck size={19} />
                                <h3 className="text-sm font-extrabold">
                                    توجه به سلامت شما
                                </h3>
                            </div>

                            <p className="mt-3 text-xs leading-7 text-[#302B36]/65">
                                معلومات این دستیار جنبه آموزشی دارد و جایگزین
                                معاینه، تشخیص یا مشوره داکتر و کارکنان صحی نیست.
                                در صورت مشاهده علایم خطر، فوراً به مرکز صحی مراجعه کنید.
                            </p>
                        </div>

                        {/* Footer Info */}
                        <div className="mt-auto flex items-center justify-center gap-2 py-3 text-[11px] text-[#302B36]/40">
                            <Clock3 size={14} />
                            همیشه همراه آگاهی شما
                        </div>
                    </aside>
                </div>

                {/* Bottom */}
                <footer className="pt-5 text-center">
                    <p className="text-[10px] text-[#302B36]/35">
                        MADAR · همراه آگاهی و سلامت مادر و کودک
                    </p>
                </footer>
            </div>
        </main>
    );
}
