
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
    Activity,
    ArrowLeft,
    ArrowRight,
    Baby,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Heart,
    History,
    Info,
    Pause,
    Play,
    RotateCcw,
    ShieldAlert,
    Sparkles,
    Trash2,
    Timer,
    Waves,
    X,
} from "lucide-react";

type MovementSession = {
    id: string;
    date: string;
    startTime: string;
    endTime: string;
    movements: number;
    duration: number;
};

const STORAGE_KEY = "madar-fetal-movement-history";

function formatTime(seconds: number) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    return [hours, minutes, remainingSeconds]
        .map((value) => String(value).padStart(2, "0"))
        .join(":");
}

function formatDuration(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    if (minutes === 0) {
        return `${remainingSeconds} ثانیه`;
    }

    if (remainingSeconds === 0) {
        return `${minutes} دقیقه`;
    }

    return `${minutes} دقیقه و ${remainingSeconds} ثانیه`;
}

function formatDate(date: string) {
    return new Date(date).toLocaleDateString("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function formatClock(date: string) {
    return new Date(date).toLocaleTimeString("fa-AF", {
        hour: "2-digit",
        minute: "2-digit",
    });
}

export default function FetalMovementPage() {
    const [movements, setMovements] = useState(0);
    const [elapsed, setElapsed] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [sessions, setSessions] = useState<MovementSession[]>([]);
    const [showHistory, setShowHistory] = useState(false);
    const [showFinishConfirm, setShowFinishConfirm] = useState(false);
    const [hydrated, setHydrated] = useState(false);

    const startTimeRef = useRef<number | null>(null);
    const accumulatedRef = useRef(0);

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
            console.error("Could not load fetal movement history.");
        }

        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!isRunning) return;

        const interval = window.setInterval(() => {
            if (startTimeRef.current !== null) {
                const currentElapsed = Math.floor(
                    (Date.now() - startTimeRef.current) / 1000
                );

                setElapsed(accumulatedRef.current + currentElapsed);
            }
        }, 500);

        return () => window.clearInterval(interval);
    }, [isRunning]);

    const saveHistory = (newSessions: MovementSession[]) => {
        setSessions(newSessions);

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newSessions));
        } catch {
            console.error("Could not save fetal movement history.");
        }
    };

    const startSession = () => {
        if (isRunning) return;

        if (!hasStarted) {
            setMovements(0);
            setElapsed(0);
            accumulatedRef.current = 0;
        }

        startTimeRef.current = Date.now();
        setHasStarted(true);
        setIsRunning(true);
    };

    const pauseSession = () => {
        if (startTimeRef.current !== null) {
            const currentElapsed = Math.floor(
                (Date.now() - startTimeRef.current) / 1000
            );

            accumulatedRef.current += currentElapsed;
            setElapsed(accumulatedRef.current);
        }

        startTimeRef.current = null;
        setIsRunning(false);
    };

    const registerMovement = () => {
        if (!isRunning) return;

        setMovements((previous) => previous + 1);
    };

    const resetSession = () => {
        setIsRunning(false);
        setHasStarted(false);
        setMovements(0);
        setElapsed(0);
        startTimeRef.current = null;
        accumulatedRef.current = 0;
        setShowFinishConfirm(false);
    };

    const finishSession = () => {
        if (movements === 0) {
            setShowFinishConfirm(false);
            resetSession();
            return;
        }

        const now = new Date();

        const startDate = new Date(
            now.getTime() - elapsed * 1000
        );

        const session: MovementSession = {
            id: `${Date.now()}`,
            date: now.toISOString(),
            startTime: startDate.toISOString(),
            endTime: now.toISOString(),
            movements,
            duration: elapsed,
        };

        const updated = [session, ...sessions].slice(0, 30);

        saveHistory(updated);
        resetSession();
    };

    const deleteSession = (id: string) => {
        const updated = sessions.filter((session) => session.id !== id);
        saveHistory(updated);
    };

    const totalMovements = sessions.reduce(
        (total, session) => total + session.movements,
        0
    );

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] pb-20 text-[#302B36]"
        >
            {/* Hero */}
            <section className="relative overflow-hidden px-5 pb-12 pt-10 sm:px-8">
                <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#AFA0C8]/20 blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

                <div className="relative mx-auto max-w-6xl">
                    <div className="mb-8 flex items-center gap-2 text-xs text-[#918998]">
                        <Link href="/" className="hover:text-[#62527A]">
                            خانه
                        </Link>
                        <ArrowLeft size={13} />
                        <Link
                            href="/calculator"
                            className="hover:text-[#62527A]"
                        >
                            محاسبه‌گر
                        </Link>
                        <ArrowLeft size={13} />
                        <span className="font-semibold text-[#62527A]">
                            حرکات جنین
                        </span>
                    </div>

                    <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                        <div>
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white/70 px-4 py-2 text-xs text-[#62527A]">
                                <Sparkles size={15} />
                                ابزار پیگیری حرکات جنین
                            </div>

                            <h1 className="text-3xl font-bold leading-[1.7] sm:text-4xl lg:text-5xl">
                                شمارش حرکات
                                <span className="block text-[#62527A]">
                                    کوچولوی شما
                                </span>
                            </h1>

                            <p className="mt-5 max-w-xl text-sm leading-8 text-[#827A88] sm:text-base">
                                حرکات جنین را در جریان یک جلسه ثبت کنید، مدت زمان را
                                دنبال نمایید و تغییرات الگوی معمول حرکات را با دقت
                                بیشتری پیگیری کنید.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-5 text-xs text-[#827A88]">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 size={17} className="text-[#78977F]" />
                                    ثبت آسان حرکات
                                </div>
                                <div className="flex items-center gap-2">
                                    <Timer size={17} className="text-[#78977F]" />
                                    زمان‌سنج
                                </div>
                                <div className="flex items-center gap-2">
                                    <History size={17} className="text-[#78977F]" />
                                    تاریخچه جلسات
                                </div>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-sm">
                            <div className="absolute inset-6 rounded-full bg-[#AFA0C8]/20 blur-3xl" />

                            <div className="relative rounded-[2rem] border border-white bg-white/85 p-7 shadow-[0_20px_60px_rgba(72,57,91,0.08)]">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-bold">لحظه‌های شیرین</p>
                                        <p className="mt-1 text-xs text-[#958C9C]">
                                            پیگیری حرکت‌های جنین
                                        </p>
                                    </div>

                                    <div className="rounded-2xl bg-[#F0ECF5] p-3 text-[#62527A]">
                                        <Baby size={26} />
                                    </div>
                                </div>

                                <div className="my-8 flex justify-center">
                                    <div className="flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-[#F0ECF5] bg-[#FBF9F6]">
                                        <div className="text-center">
                                            <Heart
                                                size={33}
                                                fill="#AFA0C8"
                                                className="mx-auto text-[#62527A]"
                                            />
                                            <p className="mt-3 text-sm font-bold text-[#62527A]">
                                                مادر و کودک
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl bg-[#F0F4F0] p-4">
                                    <div className="flex items-center gap-2 text-[#728F7C]">
                                        <Waves size={18} />
                                        <p className="text-xs font-semibold">
                                            به حرکات معمول جنین توجه کنید
                                        </p>
                                    </div>
                                    <p className="mt-2 text-xs leading-7 text-[#7C8B7E]">
                                        هر مادر الگوی معمول حرکات جنین خود را بهتر می‌شناسد.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Important warning */}
            <section className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="flex items-start gap-3 rounded-2xl border border-[#EBCFD2] bg-[#FBF0F1] p-5">
                    <ShieldAlert
                        size={22}
                        className="mt-1 shrink-0 text-[#A65F68]"
                    />
                    <div>
                        <h2 className="text-sm font-bold text-[#A65F68]">
                            هشدار مهم صحی
                        </h2>
                        <p className="mt-2 text-xs leading-7 text-[#916D73]">
                            اگر حرکات جنین نسبت به الگوی معمول کمتر شده، ضعیف شده
                            یا متوقف گردیده است، فوراً با قابله یا شفاخانه تماس
                            بگیرید. برای رسیدن به تعداد مشخصی از حرکات یا تکمیل
                            شمارش منتظر نمانید. این ابزار جایگزین بررسی صحی نیست.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main tracker */}
            <section className="mx-auto mt-8 grid max-w-6xl gap-6 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-5 shadow-[0_12px_40px_rgba(72,57,91,0.05)] sm:p-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-[#9A89B0]">
                                جلسه شمارش
                            </p>
                            <h2 className="mt-2 text-xl font-bold">
                                ثبت حرکات جنین
                            </h2>
                        </div>
                        <div className="rounded-2xl bg-[#F0ECF5] p-3 text-[#62527A]">
                            <Activity size={24} />
                        </div>
                    </div>

                    <div className="mt-8 rounded-[1.7rem] bg-[#FBF9F6] p-6 text-center sm:p-8">
                        <p className="text-xs text-[#958C9C]">
                            تعداد حرکات ثبت‌شده
                        </p>

                        <div className="my-5 flex items-center justify-center">
                            <div className="flex h-36 w-36 items-center justify-center rounded-full border-[9px] border-[#EAE4F0] bg-white shadow-sm sm:h-40 sm:w-40">
                                <div>
                                    <p className="text-5xl font-bold tabular-nums text-[#62527A]">
                                        {movements}
                                    </p>
                                    <p className="mt-2 text-xs text-[#958C9C]">
                                        حرکت
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-[#728F7C]">
                            <Clock3 size={17} />
                            <span className="text-xs font-semibold">
                                مدت زمان جلسه
                            </span>
                        </div>

                        <p
                            dir="ltr"
                            className="mt-2 text-3xl font-bold tabular-nums tracking-wider text-[#302B36]"
                        >
                            {formatTime(elapsed)}
                        </p>

                        <p className="mt-2 text-[11px] text-[#A39BAA]">
                            {isRunning
                                ? "زمان‌سنج در حال اجرا است"
                                : hasStarted
                                    ? "زمان‌سنج متوقف شده است"
                                    : "برای آغاز، دکمه شروع را فشار دهید"}
                        </p>
                    </div>

                    <div className="mt-7">
                        <button
                            type="button"
                            disabled={!isRunning}
                            onClick={registerMovement}
                            className="group flex w-full flex-col items-center justify-center rounded-[1.7rem] bg-[#62527A] px-5 py-7 text-white shadow-lg shadow-[#62527A]/15 transition hover:bg-[#514265] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white/15 transition group-hover:scale-105">
                                <Heart size={30} fill="white" />
                            </div>
                            <span className="text-lg font-bold">
                                ثبت یک حرکت
                            </span>
                            <span className="mt-2 text-xs text-[#E7DFEF]">
                                با هر حرکت جداگانه جنین فشار دهید
                            </span>
                        </button>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                        {!isRunning ? (
                            <button
                                type="button"
                                onClick={startSession}
                                className="flex items-center justify-center gap-2 rounded-2xl bg-[#EDF3EF] px-4 py-4 text-sm font-semibold text-[#587A61] transition hover:bg-[#E2ECE4]"
                            >
                                <Play size={18} fill="currentColor" />
                                {hasStarted ? "ادامه شمارش" : "شروع شمارش"}
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={pauseSession}
                                className="flex items-center justify-center gap-2 rounded-2xl bg-[#F8F1E8] px-4 py-4 text-sm font-semibold text-[#A27C55] transition hover:bg-[#F1E7D9]"
                            >
                                <Pause size={18} />
                                توقف موقت
                            </button>
                        )}

                        <button
                            type="button"
                            onClick={() => {
                                if (hasStarted) {
                                    setShowFinishConfirm(true);
                                } else {
                                    resetSession();
                                }
                            }}
                            disabled={!hasStarted}
                            className="flex items-center justify-center gap-2 rounded-2xl border border-[#EAE5EE] px-4 py-4 text-sm font-semibold text-[#81788A] transition hover:bg-[#F7F4F9] disabled:opacity-40"
                        >
                            <CheckCircle2 size={18} />
                            پایان جلسه
                        </button>
                    </div>

                    {hasStarted && (
                        <button
                            type="button"
                            onClick={resetSession}
                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs text-[#A65F68] transition hover:bg-[#FBF0F1]"
                        >
                            <RotateCcw size={15} />
                            لغو جلسه و شروع دوباره
                        </button>
                    )}

                    <p className="mt-5 text-center text-[11px] leading-6 text-[#A39BAA]">
                        اگر حرکت‌های جنین کمتر از معمول شده است، برای تکمیل
                        این جلسه منتظر نمانید و با مرکز صحی تماس بگیرید.
                    </p>
                </div>

                {/* Statistics */}
                <div className="space-y-5">
                    <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-bold">خلاصه فعالیت‌ها</h3>
                                <p className="mt-1 text-xs text-[#958C9C]">
                                    اطلاعات جلسات ذخیره‌شده
                                </p>
                            </div>
                            <div className="rounded-xl bg-[#EDF3EF] p-3 text-[#728F7C]">
                                <Activity size={22} />
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <div className="rounded-2xl bg-[#F0ECF5] p-4">
                                <p className="text-xs text-[#82788E]">جلسات ثبت‌شده</p>
                                <p className="mt-3 text-3xl font-bold text-[#62527A]">
                                    {sessions.length}
                                </p>
                            </div>

                            <div className="rounded-2xl bg-[#EDF3EF] p-4">
                                <p className="text-xs text-[#7C8B7E]">
                                    مجموع حرکات ثبت‌شده
                                </p>
                                <p className="mt-3 text-3xl font-bold text-[#728F7C]">
                                    {totalMovements}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowHistory(!showHistory)}
                            className="mt-5 flex w-full items-center justify-between rounded-xl border border-[#ECE6F0] px-4 py-3 text-xs font-semibold text-[#62527A] transition hover:bg-[#F7F4F9]"
                        >
                            <span className="flex items-center gap-2">
                                <History size={17} />
                                {showHistory ? "بستن تاریخچه" : "مشاهده تاریخچه"}
                            </span>
                            <ArrowLeft
                                size={16}
                                className={`transition ${showHistory ? "-rotate-90" : ""}`}
                            />
                        </button>
                    </div>

                    <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-[#F8F1E8] p-3 text-[#A27C55]">
                                <Info size={22} />
                            </div>
                            <h3 className="font-bold">چگونه استفاده کنیم؟</h3>
                        </div>

                        <div className="mt-5 space-y-4">
                            {[
                                "در یک زمان مناسب و آرام بنشینید یا به پهلو استراحت کنید.",
                                "برای آغاز، دکمه شروع شمارش را فشار دهید.",
                                "با هر حرکت جداگانه جنین، دکمه ثبت حرکت را فشار دهید.",
                                "زمان و تعداد حرکات را ثبت و پیگیری کنید.",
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

            {/* History */}
            {showHistory && (
                <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                    <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-5 sm:p-8">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold">تاریخچه جلسات</h2>
                                <p className="mt-2 text-xs text-[#958C9C]">
                                    حداکثر ۳۰ جلسه اخیر در همین مرورگر نگهداری می‌شود.
                                </p>
                            </div>
                            <History size={23} className="text-[#62527A]" />
                        </div>

                        {!hydrated ? (
                            <p className="py-8 text-center text-xs text-[#958C9C]">
                                در حال بارگذاری...
                            </p>
                        ) : sessions.length === 0 ? (
                            <div className="rounded-2xl bg-[#FBF9F6] px-5 py-12 text-center">
                                <CalendarDays
                                    size={30}
                                    className="mx-auto text-[#AFA0C8]"
                                />
                                <p className="mt-4 text-sm font-semibold">
                                    هنوز جلسه‌ای ثبت نشده است.
                                </p>
                                <p className="mt-2 text-xs text-[#958C9C]">
                                    پس از پایان اولین جلسه، معلومات آن این‌جا نمایش داده می‌شود.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {sessions.map((session) => (
                                    <div
                                        key={session.id}
                                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EEE9F0] bg-[#FBFAFC] p-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                                                <Baby size={20} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold">
                                                    {formatDate(session.date)}
                                                </p>
                                                <p className="mt-1 text-xs text-[#958C9C]">
                                                    {formatClock(session.startTime)} تا{" "}
                                                    {formatClock(session.endTime)}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-5">
                                            <div className="text-center">
                                                <p className="text-lg font-bold text-[#62527A]">
                                                    {session.movements}
                                                </p>
                                                <p className="text-[10px] text-[#958C9C]">
                                                    حرکت
                                                </p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-sm font-bold text-[#728F7C]">
                                                    {formatDuration(session.duration)}
                                                </p>
                                                <p className="text-[10px] text-[#958C9C]">
                                                    مدت جلسه
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => deleteSession(session.id)}
                                                aria-label="حذف جلسه"
                                                className="rounded-xl p-2 text-[#B56C74] transition hover:bg-[#F8ECEE]"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Health note */}
            <section className="mx-auto mt-10 max-w-6xl px-5 sm:px-8">
                <div className="rounded-[2rem] bg-[#62527A] p-6 text-white sm:p-8">
                    <div className="flex items-start gap-4">
                        <div className="rounded-2xl bg-white/15 p-3">
                            <ShieldAlert size={25} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold">
                                چه زمانی باید به شفاخانه مراجعه کنیم؟
                            </h2>
                            <p className="mt-3 text-xs leading-8 text-[#E7DFEF]">
                                اگر حرکات جنین نسبت به معمول کاهش یافته، تغییر واضح کرده
                                یا احساس می‌کنید جنین حرکت نمی‌کند، فوراً با داکتر، قابله
                                یا بخش زایمان شفاخانه تماس بگیرید. برای دیدن نتیجه این
                                محاسبه‌گر یا رسیدن به ۱۰ حرکت منتظر نمانید.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                <div className="flex flex-col gap-3 rounded-2xl border border-[#ECE6F0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-7 text-[#89818E]">
                        این ابزار برای ثبت شخصی حرکات است و نمی‌تواند سلامت جنین را
                        تأیید کند یا جایگزین بررسی صحی باشد.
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

            {/* Finish confirmation */}
            {showFinishConfirm && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#211B29]/55 p-4 backdrop-blur-sm"
                    onClick={() => setShowFinishConfirm(false)}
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
                                onClick={() => setShowFinishConfirm(false)}
                                aria-label="بستن"
                                className="rounded-full p-2 text-[#81788A] hover:bg-[#F0ECF5]"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <h2 className="mt-5 text-lg font-bold">
                            پایان جلسه شمارش؟
                        </h2>

                        <p className="mt-3 text-xs leading-7 text-[#81788A]">
                            {movements > 0
                                ? `در این جلسه ${movements} حرکت را در مدت ${formatDuration(elapsed)} ثبت کرده‌اید. آیا می‌خواهید معلومات آن ذخیره شود؟`
                                : "در این جلسه هیچ حرکتی ثبت نشده است. می‌توانید جلسه را پایان دهید."}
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
                                onClick={() => setShowFinishConfirm(false)}
                                className="rounded-xl border border-[#DED6E5] bg-white px-4 py-3 text-xs font-semibold text-[#62527A]"
                            >
                                ادامه شمارش
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
