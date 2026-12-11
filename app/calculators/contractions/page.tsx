
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    Activity,
    ArrowLeft,
    ArrowRight,
    Baby,
    CheckCircle2,
    Clock3,
    HeartPulse,
    History,
    Info,
    Pause,
    Play,
    RotateCcw,
    ShieldAlert,
    Timer,
    Waves,
    X,
    Trash2,
    BookOpen,
    ChevronDown,
    ChevronUp,
} from "lucide-react";

type Contraction = {
    id: string;
    startedAt: number;
    endedAt: number;
    duration: number;
    interval: number | null;
};

type SavedSession = {
    id: string;
    date: string;
    contractions: Contraction[];
};

const STORAGE_KEY = "madar-contraction-history";

function formatTime(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
        remaining
    ).padStart(2, "0")}`;
}

function formatDuration(seconds: number) {
    if (seconds < 60) return `${seconds} ثانیه`;

    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return remaining > 0
        ? `${minutes} دقیقه و ${remaining} ثانیه`
        : `${minutes} دقیقه`;
}

function formatClock(timestamp: number) {
    return new Date(timestamp).toLocaleTimeString("fa-AF", {
        hour: "2-digit",
        minute: "2-digit",
    });
}

function formatDate(timestamp: number) {
    return new Date(timestamp).toLocaleDateString("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

export default function ContractionsPage() {
    const [contractions, setContractions] = useState<Contraction[]>([]);
    const [sessions, setSessions] = useState<SavedSession[]>([]);
    const [isContracting, setIsContracting] = useState(false);
    const [elapsed, setElapsed] = useState(0);
    const [showHistory, setShowHistory] = useState(false);
    const [showEducation, setShowEducation] = useState(false);
    const [showFinish, setShowFinish] = useState(false);
    const [hydrated, setHydrated] = useState(false);

    const contractionStartRef = useRef<number | null>(null);
    const lastStartRef = useRef<number | null>(null);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved) {
                const parsed = JSON.parse(saved);

                if (Array.isArray(parsed)) {
                    setSessions(parsed);
                }
            }
        } catch {
            console.error("Unable to load contraction history.");
        }

        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!isContracting) return;

        const interval = window.setInterval(() => {
            if (contractionStartRef.current !== null) {
                setElapsed(
                    Math.floor(
                        (Date.now() - contractionStartRef.current) / 1000
                    )
                );
            }
        }, 500);

        return () => window.clearInterval(interval);
    }, [isContracting]);

    const saveSessions = (updated: SavedSession[]) => {
        setSessions(updated);

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
            console.error("Unable to save contraction history.");
        }
    };

    const startContraction = () => {
        if (isContracting) return;

        const now = Date.now();

        contractionStartRef.current = now;
        setElapsed(0);
        setIsContracting(true);
    };

    const endContraction = () => {
        if (!isContracting || contractionStartRef.current === null) {
            return;
        }

        const now = Date.now();
        const start = contractionStartRef.current;

        const duration = Math.max(1, Math.floor((now - start) / 1000));

        const interval =
            lastStartRef.current !== null
                ? Math.floor((start - lastStartRef.current) / 1000)
                : null;

        const newContraction: Contraction = {
            id: `${now}`,
            startedAt: start,
            endedAt: now,
            duration,
            interval,
        };

        setContractions((previous) => [
            ...previous,
            newContraction,
        ]);

        lastStartRef.current = start;
        contractionStartRef.current = null;

        setIsContracting(false);
        setElapsed(0);
    };

    const undoLastContraction = () => {
        if (isContracting || contractions.length === 0) return;

        const updated = contractions.slice(0, -1);
        const previous = updated[updated.length - 1];

        setContractions(updated);
        lastStartRef.current = previous?.startedAt ?? null;
    };

    const resetSession = () => {
        setContractions([]);
        setIsContracting(false);
        setElapsed(0);
        contractionStartRef.current = null;
        lastStartRef.current = null;
        setShowFinish(false);
    };

    const finishSession = () => {
        if (isContracting) return;

        if (contractions.length > 0) {
            const session: SavedSession = {
                id: `${Date.now()}`,
                date: new Date().toISOString(),
                contractions,
            };

            saveSessions([session, ...sessions].slice(0, 30));
        }

        resetSession();
    };

    const deleteSession = (id: string) => {
        saveSessions(sessions.filter((session) => session.id !== id));
    };

    const averageDuration =
        contractions.length > 0
            ? Math.round(
                contractions.reduce(
                    (sum, item) => sum + item.duration,
                    0
                ) / contractions.length
            )
            : 0;

    const intervals = contractions
        .map((item) => item.interval)
        .filter((value): value is number => value !== null);

    const averageInterval =
        intervals.length > 0
            ? Math.round(
                intervals.reduce((sum, value) => sum + value, 0) /
                intervals.length
            )
            : null;

    const latest = contractions[contractions.length - 1];

    const allContractions = sessions.reduce(
        (sum, session) => sum + session.contractions.length,
        0
    );

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] pb-20 text-[#302B36]"
        >
            {/* HERO */}
            <section className="relative overflow-hidden px-5 pb-12 pt-9 sm:px-8">
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#AFA0C8]/20 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

                <div className="relative mx-auto max-w-6xl">
                    <div className="mb-8 flex items-center gap-2 text-xs text-[#958C9C]">
                        <Link href="/" className="hover:text-[#62527A]">
                            خانه
                        </Link>
                        <ArrowLeft size={13} />
                        <Link href="/calculator" className="hover:text-[#62527A]">
                            محاسبه‌گر
                        </Link>
                        <ArrowLeft size={13} />
                        <span className="font-semibold text-[#62527A]">
                            انقباضات رحم
                        </span>
                    </div>

                    <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                        <div>
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white/70 px-4 py-2 text-xs text-[#62527A]">
                                <Activity size={15} />
                                ابزار پیگیری دردهای زایمان
                            </div>

                            <h1 className="text-3xl font-bold leading-[1.7] sm:text-4xl lg:text-5xl">
                                زمان‌سنج
                                <span className="block text-[#62527A]">
                                    انقباضات رحم
                                </span>
                            </h1>

                            <p className="mt-5 max-w-xl text-sm leading-8 text-[#827A88] sm:text-base">
                                زمان شروع و پایان هر انقباض را ثبت کنید، مدت درد و
                                فاصله میان انقباض‌ها را ببینید و معلومات آن را برای
                                شریک ساختن با قابله یا داکتر نگهداری نمایید.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-5 text-xs text-[#827A88]">
                                <div className="flex items-center gap-2">
                                    <Clock3 size={17} className="text-[#728F7C]" />
                                    زمان‌سنج زنده
                                </div>
                                <div className="flex items-center gap-2">
                                    <Activity size={17} className="text-[#728F7C]" />
                                    محاسبه فاصله دردها
                                </div>
                                <div className="flex items-center gap-2">
                                    <History size={17} className="text-[#728F7C]" />
                                    تاریخچه جلسات
                                </div>
                            </div>
                        </div>

                        <div className="mx-auto w-full max-w-sm">
                            <div className="rounded-[2rem] border border-white bg-white/85 p-7 shadow-[0_20px_60px_rgba(72,57,91,0.08)]">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-bold">
                                            آمادگی برای زایمان
                                        </p>
                                        <p className="mt-1 text-xs text-[#958C9C]">
                                            همراه شما در این مرحله
                                        </p>
                                    </div>
                                    <div className="rounded-2xl bg-[#F0ECF5] p-3 text-[#62527A]">
                                        <Baby size={27} />
                                    </div>
                                </div>

                                <div className="my-8 flex justify-center">
                                    <div className="flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-[#F0ECF5] bg-[#FBF9F6]">
                                        <div className="text-center">
                                            <HeartPulse
                                                size={35}
                                                className="mx-auto text-[#62527A]"
                                            />
                                            <p className="mt-3 text-sm font-bold text-[#62527A]">
                                                مادر و کودک
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl bg-[#EDF3EF] p-4">
                                    <div className="flex items-center gap-2 text-[#728F7C]">
                                        <CheckCircle2 size={17} />
                                        <p className="text-xs font-semibold">
                                            معلومات خود را ثبت کنید
                                        </p>
                                    </div>
                                    <p className="mt-2 text-xs leading-7 text-[#7C8B7E]">
                                        ثبت دقیق زمان انقباض‌ها می‌تواند در گزارش وضعیت
                                        به قابله یا داکتر کمک کند.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* WARNING */}
            <section className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="flex items-start gap-3 rounded-2xl border border-[#EBCFD2] bg-[#FBF0F1] p-5">
                    <ShieldAlert
                        size={23}
                        className="mt-1 shrink-0 text-[#A65F68]"
                    />
                    <div>
                        <h2 className="text-sm font-bold text-[#A65F68]">
                            چه وقت باید فوراً به شفاخانه مراجعه کنید؟
                        </h2>
                        <p className="mt-2 text-xs leading-7 text-[#916D73]">
                            در صورت خون‌ریزی، خروج مایع از مهبل، کاهش یا توقف حرکات
                            جنین، درد شدید و مداوم، تب یا احساس فشار شدید برای زایمان،
                            فوراً با شفاخانه یا قابله تماس بگیرید. برای تکمیل شمارش
                            منتظر نمانید. اگر بارداری کمتر از ۳۷ هفته است و انقباضات
                            منظم یا تکراری دارید، فوراً ارزیابی صحی بگیرید.
                        </p>
                    </div>
                </div>
            </section>

            {/* TRACKER */}
            <section className="mx-auto mt-8 grid max-w-6xl gap-6 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-5 shadow-[0_12px_40px_rgba(72,57,91,0.05)] sm:p-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-[#9A89B0]">
                                زمان‌سنج انقباض
                            </p>
                            <h2 className="mt-2 text-xl font-bold">
                                ثبت انقباض رحم
                            </h2>
                        </div>
                        <div className="rounded-2xl bg-[#F0ECF5] p-3 text-[#62527A]">
                            <Timer size={24} />
                        </div>
                    </div>

                    <div className="mt-8 rounded-[1.7rem] bg-[#FBF9F6] p-6 text-center sm:p-8">
                        <div
                            className={`mx-auto flex h-36 w-36 items-center justify-center rounded-full border-[9px] bg-white sm:h-40 sm:w-40 ${isContracting
                                    ? "border-[#E9C9CD]"
                                    : "border-[#EAE4F0]"
                                }`}
                        >
                            <div>
                                <p
                                    dir="ltr"
                                    className={`text-4xl font-bold tabular-nums ${isContracting
                                            ? "text-[#B56C74]"
                                            : "text-[#62527A]"
                                        }`}
                                >
                                    {formatTime(elapsed)}
                                </p>
                                <p className="mt-2 text-xs text-[#958C9C]">
                                    {isContracting ? "مدت انقباض" : "زمان انقباض"}
                                </p>
                            </div>
                        </div>

                        <div className="mt-6">
                            <p
                                className={`text-sm font-bold ${isContracting
                                        ? "text-[#B56C74]"
                                        : "text-[#62527A]"
                                    }`}
                            >
                                {isContracting
                                    ? "انقباض در جریان است"
                                    : "آماده ثبت انقباض بعدی"}
                            </p>
                            <p className="mt-2 text-xs text-[#958C9C]">
                                {isContracting
                                    ? "وقتی درد و سفتی رحم پایان یافت، دکمه پایان را فشار دهید."
                                    : "با شروع سفتی رحم یا درد، دکمه شروع را فشار دهید."}
                            </p>
                        </div>
                    </div>

                    <div className="mt-7">
                        {!isContracting ? (
                            <button
                                type="button"
                                onClick={startContraction}
                                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#62527A] px-5 py-5 text-white shadow-lg shadow-[#62527A]/15 transition hover:bg-[#514265] active:scale-[0.99]"
                            >
                                <Play size={22} fill="white" />
                                <span className="text-base font-bold">
                                    شروع انقباض
                                </span>
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={endContraction}
                                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#B56C74] px-5 py-5 text-white shadow-lg shadow-[#B56C74]/15 transition hover:bg-[#9E5962] active:scale-[0.99]"
                            >
                                <Pause size={22} />
                                <span className="text-base font-bold">
                                    پایان انقباض
                                </span>
                            </button>
                        )}
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={undoLastContraction}
                            disabled={isContracting || contractions.length === 0}
                            className="flex items-center justify-center gap-2 rounded-xl border border-[#EAE5EE] px-3 py-3 text-xs font-semibold text-[#81788A] transition hover:bg-[#F7F4F9] disabled:opacity-40"
                        >
                            <RotateCcw size={16} />
                            حذف ثبت آخر
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowFinish(true)}
                            disabled={isContracting || contractions.length === 0}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#EDF3EF] px-3 py-3 text-xs font-semibold text-[#587A61] transition hover:bg-[#E2ECE4] disabled:opacity-40"
                        >
                            <CheckCircle2 size={16} />
                            پایان جلسه
                        </button>
                    </div>

                    <p className="mt-5 text-center text-[11px] leading-6 text-[#A39BAA]">
                        فاصله انقباض‌ها از شروع یک انقباض تا شروع انقباض بعدی
                        محاسبه می‌شود.
                    </p>
                </div>

                {/* SUMMARY */}
                <div className="space-y-5">
                    <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-bold">خلاصه انقباضات</h3>
                                <p className="mt-1 text-xs text-[#958C9C]">
                                    معلومات جلسه فعلی
                                </p>
                            </div>
                            <div className="rounded-xl bg-[#EDF3EF] p-3 text-[#728F7C]">
                                <Activity size={22} />
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <div className="rounded-2xl bg-[#F0ECF5] p-4">
                                <p className="text-xs text-[#82788E]">
                                    تعداد انقباض‌ها
                                </p>
                                <p className="mt-3 text-3xl font-bold text-[#62527A]">
                                    {contractions.length}
                                </p>
                            </div>

                            <div className="rounded-2xl bg-[#EDF3EF] p-4">
                                <p className="text-xs text-[#7C8B7E]">
                                    میانگین مدت
                                </p>
                                <p className="mt-3 text-xl font-bold text-[#728F7C]">
                                    {contractions.length > 0
                                        ? formatDuration(averageDuration)
                                        : "—"}
                                </p>
                            </div>
                        </div>

                        <div className="mt-3 rounded-2xl bg-[#FBF9F6] p-4">
                            <p className="text-xs text-[#958C9C]">
                                میانگین فاصله میان انقباض‌ها
                            </p>
                            <p className="mt-2 text-xl font-bold text-[#62527A]">
                                {averageInterval !== null
                                    ? formatDuration(averageInterval)
                                    : "پس از انقباض دوم"}
                            </p>
                        </div>

                        {latest && (
                            <div className="mt-4 rounded-2xl border border-[#EEE9F0] p-4">
                                <p className="text-xs font-semibold text-[#62527A]">
                                    آخرین انقباض
                                </p>
                                <div className="mt-3 flex justify-between gap-3 text-xs">
                                    <span className="text-[#958C9C]">
                                        مدت: {formatDuration(latest.duration)}
                                    </span>
                                    <span className="text-[#958C9C]">
                                        شروع: {formatClock(latest.startedAt)}
                                    </span>
                                </div>
                                <p className="mt-2 text-xs text-[#958C9C]">
                                    فاصله:{" "}
                                    {latest.interval !== null
                                        ? formatDuration(latest.interval)
                                        : "اولین انقباض"}
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-[#F8F1E8] p-3 text-[#A27C55]">
                                <Info size={22} />
                            </div>
                            <h3 className="font-bold">راهنمای استفاده</h3>
                        </div>

                        <div className="mt-5 space-y-4">
                            {[
                                "با شروع سفتی رحم یا درد، دکمه شروع انقباض را فشار دهید.",
                                "با پایان انقباض، دکمه پایان را فشار دهید.",
                                "برای انقباض بعدی همین کار را تکرار کنید.",
                                "فاصله انقباض‌ها و مدت آن‌ها به صورت خودکار محاسبه می‌شود.",
                            ].map((item, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F0ECF5] text-xs font-bold text-[#62527A]">
                                        {index + 1}
                                    </span>
                                    <p className="text-xs leading-7 text-[#81788A]">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CURRENT SESSION LIST */}
            <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-5 sm:p-8">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold">انقباضات این جلسه</h2>
                            <p className="mt-2 text-xs text-[#958C9C]">
                                {contractions.length} انقباض ثبت شده است.
                            </p>
                        </div>
                        <div className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                            <Waves size={22} />
                        </div>
                    </div>

                    {contractions.length === 0 ? (
                        <div className="rounded-2xl bg-[#FBF9F6] px-5 py-12 text-center">
                            <Activity
                                size={32}
                                className="mx-auto text-[#AFA0C8]"
                            />
                            <p className="mt-4 text-sm font-semibold">
                                هنوز انقباضی ثبت نشده است.
                            </p>
                            <p className="mt-2 text-xs text-[#958C9C]">
                                با شروع درد، شمارش را آغاز کنید.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {contractions.map((item, index) => (
                                <div
                                    key={item.id}
                                    className="grid grid-cols-2 gap-4 rounded-2xl border border-[#EEE9F0] bg-[#FBFAFC] p-4 sm:grid-cols-4"
                                >
                                    <div>
                                        <p className="text-[11px] text-[#958C9C]">
                                            انقباض
                                        </p>
                                        <p className="mt-2 text-sm font-bold text-[#62527A]">
                                            {index + 1}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-[#958C9C]">
                                            زمان شروع
                                        </p>
                                        <p className="mt-2 text-sm font-semibold">
                                            {formatClock(item.startedAt)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-[#958C9C]">
                                            مدت انقباض
                                        </p>
                                        <p className="mt-2 text-sm font-semibold text-[#728F7C]">
                                            {formatDuration(item.duration)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-[#958C9C]">
                                            فاصله تا بعدی
                                        </p>
                                        <p className="mt-2 text-sm font-semibold">
                                            {item.interval !== null
                                                ? formatDuration(item.interval)
                                                : "اولین انقباض"}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* EDUCATION */}
            <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                <button
                    type="button"
                    onClick={() => setShowEducation(!showEducation)}
                    className="flex w-full items-center justify-between rounded-[1.5rem] border border-[#ECE6F0] bg-white p-5 text-right transition hover:bg-[#FAF8FC]"
                >
                    <span className="flex items-center gap-3">
                        <span className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                            <BookOpen size={22} />
                        </span>
                        <span>
                            <span className="block text-sm font-bold">
                                تفاوت انقباضات تمرینی و انقباضات زایمان
                            </span>
                            <span className="mt-1 block text-xs text-[#958C9C]">
                                معلومات مهم درباره انواع انقباضات رحم
                            </span>
                        </span>
                    </span>
                    {showEducation ? (
                        <ChevronUp size={20} className="text-[#62527A]" />
                    ) : (
                        <ChevronDown size={20} className="text-[#62527A]" />
                    )}
                </button>

                {showEducation && (
                    <div className="mt-3 grid gap-4 md:grid-cols-2">
                        <div className="rounded-2xl border border-[#ECE6F0] bg-white p-6">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-[#EDF3EF] p-3 text-[#728F7C]">
                                    <HeartPulse size={22} />
                                </div>
                                <h3 className="font-bold">انقباضات تمرینی</h3>
                            </div>

                            <ul className="mt-5 space-y-3 text-xs leading-7 text-[#81788A]">
                                <li>• معمولاً نظم مشخصی ندارند.</li>
                                <li>• فاصله آن‌ها ممکن است تغییر کند.</li>
                                <li>• معمولاً به تدریج قوی‌تر و نزدیک‌تر نمی‌شوند.</li>
                                <li>• ممکن است با استراحت یا تغییر فعالیت کمتر شوند.</li>
                            </ul>
                            <p className="mt-4 rounded-xl bg-[#EDF3EF] p-3 text-xs leading-6 text-[#728F7C]">
                                این انقباضات به نام براکستون هیکس نیز شناخته می‌شوند.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#ECE6F0] bg-white p-6">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-[#F8ECEE] p-3 text-[#B56C74]">
                                    <Activity size={22} />
                                </div>
                                <h3 className="font-bold">انقباضات زایمان</h3>
                            </div>

                            <ul className="mt-5 space-y-3 text-xs leading-7 text-[#81788A]">
                                <li>• معمولاً به تدریج منظم‌تر می‌شوند.</li>
                                <li>• ممکن است فاصله آن‌ها کمتر شود.</li>
                                <li>• ممکن است طولانی‌تر و قوی‌تر شوند.</li>
                                <li>• معمولاً با استراحت به طور کامل از بین نمی‌روند.</li>
                            </ul>
                            <p className="mt-4 rounded-xl bg-[#F8ECEE] p-3 text-xs leading-6 text-[#A65F68]">
                                تشخیص قطعی شروع زایمان با بررسی صحی انجام می‌شود.
                            </p>
                        </div>
                    </div>
                )}
            </section>

            {/* HISTORY */}
            <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-5 sm:p-8">
                    <button
                        type="button"
                        onClick={() => setShowHistory(!showHistory)}
                        className="flex w-full items-center justify-between text-right"
                    >
                        <div>
                            <h2 className="text-lg font-bold">تاریخچه جلسات</h2>
                            <p className="mt-2 text-xs text-[#958C9C]">
                                {sessions.length} جلسه ذخیره شده
                            </p>
                        </div>
                        <div className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                            <History size={22} />
                        </div>
                    </button>

                    {showHistory && (
                        <div className="mt-6 space-y-3">
                            {!hydrated ? (
                                <p className="text-center text-xs text-[#958C9C]">
                                    در حال بارگذاری...
                                </p>
                            ) : sessions.length === 0 ? (
                                <div className="rounded-2xl bg-[#FBF9F6] p-8 text-center text-xs text-[#958C9C]">
                                    هنوز جلسه‌ای ذخیره نشده است.
                                </div>
                            ) : (
                                sessions.map((session) => (
                                    <div
                                        key={session.id}
                                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EEE9F0] bg-[#FBFAFC] p-4"
                                    >
                                        <div>
                                            <p className="text-sm font-bold">
                                                {formatDate(new Date(session.date).getTime())}
                                            </p>
                                            <p className="mt-2 text-xs text-[#958C9C]">
                                                {session.contractions.length} انقباض ثبت‌شده
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <p className="text-xs text-[#728F7C]">
                                                میانگین مدت:{" "}
                                                {formatDuration(
                                                    Math.round(
                                                        session.contractions.reduce(
                                                            (sum, item) => sum + item.duration,
                                                            0
                                                        ) / session.contractions.length
                                                    )
                                                )}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => deleteSession(session.id)}
                                                aria-label="حذف جلسه"
                                                className="rounded-xl p-2 text-[#B56C74] hover:bg-[#F8ECEE]"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            </section>

            {/* FOOTER NOTE */}
            <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                <div className="rounded-[2rem] bg-[#62527A] p-6 text-white sm:p-8">
                    <div className="flex items-start gap-4">
                        <ShieldAlert size={25} className="mt-1 shrink-0" />
                        <div>
                            <h2 className="text-lg font-bold">
                                سلامت مادر و کودک در اولویت است
                            </h2>
                            <p className="mt-3 text-xs leading-8 text-[#E7DFEF]">
                                این زمان‌سنج فقط برای ثبت مدت و فاصله انقباض‌ها است.
                                از روی اعداد آن نمی‌توان باز شدن دهانه رحم یا شروع
                                قطعی زایمان را تشخیص داد. در صورت نگرانی، با قابله
                                یا داکتر تماس بگیرید.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#ECE6F0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-7 text-[#89818E]">
                        معلومات این صفحه در مرورگر همین دستگاه ذخیره می‌شود و
                        هنوز با حساب کاربری همگام‌سازی نشده است.
                    </p>
                    <Link
                        href="/calculator"
                        className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#62527A] hover:gap-3"
                    >
                        برگشت به محاسبه‌گرها
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

            {/* FINISH MODAL */}
            {showFinish && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#211B29]/55 p-4 backdrop-blur-sm"
                    onClick={() => setShowFinish(false)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        className="w-full max-w-sm rounded-[2rem] bg-[#FBF9F6] p-6 shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between">
                            <div className="rounded-xl bg-[#EDF3EF] p-3 text-[#728F7C]">
                                <CheckCircle2 size={23} />
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowFinish(false)}
                                aria-label="بستن"
                                className="rounded-full p-2 text-[#81788A] hover:bg-[#F0ECF5]"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <h2 className="mt-5 text-lg font-bold">
                            پایان جلسه انقباضات؟
                        </h2>
                        <p className="mt-3 text-xs leading-7 text-[#81788A]">
                            {contractions.length} انقباض در این جلسه ثبت شده است.
                            آیا می‌خواهید معلومات آن را ذخیره کنید؟
                        </p>

                        <div className="mt-6 flex gap-3">
                            <button
                                type="button"
                                onClick={finishSession}
                                className="flex-1 rounded-xl bg-[#62527A] px-4 py-3 text-xs font-semibold text-white hover:bg-[#514265]"
                            >
                                پایان و ذخیره
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowFinish(false)}
                                className="rounded-xl border border-[#DED6E5] bg-white px-4 py-3 text-xs font-semibold text-[#62527A]"
                            >
                                ادامه
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
