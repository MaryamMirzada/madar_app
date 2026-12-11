
"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Activity,
    Baby,
    // Bottle,
    CalendarDays,
    Check,
    ChevronDown,
    Clock3,
    Droplets,
    History,
    Info,
    Milk,
    Pause,
    Play,
    Plus,
    RotateCcw,
    Trash2,
    TrendingUp,
} from "lucide-react";

type FeedingSide = "left" | "right" | "both";

type FeedingEntry = {
    id: string;
    type: "breast" | "pumped";
    side?: FeedingSide;
    duration?: number;
    amount?: number;
    date: string;
};

const STORAGE_KEY = "madar-breastfeeding-history";

const sideLabels: Record<FeedingSide, string> = {
    left: "سینه چپ",
    right: "سینه راست",
    both: "هر دو سینه",
};

const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
        return `${hours.toString().padStart(2, "0")}:${minutes
            .toString()
            .padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
    }

    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;
};

const getToday = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
};

const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString("fa-AF", {
        hour: "2-digit",
        minute: "2-digit",
    });
};

export default function BreastfeedingTracker() {
    const [entries, setEntries] = useState<FeedingEntry[]>([]);
    const [hydrated, setHydrated] = useState(false);

    const [selectedSide, setSelectedSide] =
        useState<FeedingSide>("left");

    const [isRunning, setIsRunning] = useState(false);
    const [elapsed, setElapsed] = useState(0);
    const [sessionStartedAt, setSessionStartedAt] =
        useState<number | null>(null);

    const [activeTab, setActiveTab] = useState<"all" | "breast" | "pumped">(
        "all"
    );

    const [showPumpingForm, setShowPumpingForm] = useState(false);
    const [pumpedAmount, setPumpedAmount] = useState("");
    const [pumpedDate, setPumpedDate] = useState(getToday());

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) {
                    setEntries(parsed);
                }
            }
        } catch {
            console.error("Could not load breastfeeding history.");
        }

        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!hydrated) return;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    }, [entries, hydrated]);

    useEffect(() => {
        if (!isRunning) return;

        const interval = window.setInterval(() => {
            if (sessionStartedAt) {
                setElapsed(Math.floor((Date.now() - sessionStartedAt) / 1000));
            }
        }, 1000);

        return () => window.clearInterval(interval);
    }, [isRunning, sessionStartedAt]);

    const today = getToday();

    const todayEntries = useMemo(() => {
        return entries.filter(
            (entry) => entry.date.slice(0, 10) === today
        );
    }, [entries, today]);

    const breastEntries = todayEntries.filter(
        (entry) => entry.type === "breast"
    );

    const pumpedEntries = todayEntries.filter(
        (entry) => entry.type === "pumped"
    );

    const totalDuration = breastEntries.reduce(
        (sum, entry) => sum + (entry.duration || 0),
        0
    );

    const totalPumped = pumpedEntries.reduce(
        (sum, entry) => sum + (entry.amount || 0),
        0
    );

    const filteredEntries = entries.filter((entry) => {
        if (activeTab === "breast") return entry.type === "breast";
        if (activeTab === "pumped") return entry.type === "pumped";
        return true;
    });

    const startSession = () => {
        if (isRunning) return;

        setSessionStartedAt(Date.now());
        setElapsed(0);
        setIsRunning(true);
    };

    const stopSession = () => {
        if (!isRunning) return;

        const duration = sessionStartedAt
            ? Math.max(1, Math.floor((Date.now() - sessionStartedAt) / 1000))
            : elapsed;

        const newEntry: FeedingEntry = {
            id: crypto.randomUUID(),
            type: "breast",
            side: selectedSide,
            duration,
            date: new Date().toISOString(),
        };

        setEntries((previous) => [newEntry, ...previous]);
        setIsRunning(false);
        setSessionStartedAt(null);
        setElapsed(0);
    };

    const resetSession = () => {
        setIsRunning(false);
        setSessionStartedAt(null);
        setElapsed(0);
    };

    const addPumpedMilk = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const amount = Number(pumpedAmount);

        if (!Number.isFinite(amount) || amount <= 0) return;

        const newEntry: FeedingEntry = {
            id: crypto.randomUUID(),
            type: "pumped",
            amount,
            date: new Date(`${pumpedDate}T12:00:00`).toISOString(),
        };

        setEntries((previous) => [newEntry, ...previous]);
        setPumpedAmount("");
        setPumpedDate(getToday());
        setShowPumpingForm(false);
    };

    const deleteEntry = (id: string) => {
        setEntries((previous) => previous.filter((entry) => entry.id !== id));
    };

    const lastBreastEntry = entries.find(
        (entry) => entry.type === "breast"
    );

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] pb-12 text-[#302B36]"
        >
            <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#62527A]">
                            <Baby size={18} />
                            <span>مراقبت از نوزاد</span>
                            <span className="text-[#AFA0C8]">/</span>
                            <span>پیگیری شیردهی</span>
                        </div>

                        <h1 className="text-2xl font-bold sm:text-3xl">
                            پیگیری شیردهی
                        </h1>

                        <p className="mt-2 text-sm leading-7 text-[#77717D]">
                            وعده‌های شیردهی و مقدار شیر دوشیده‌شده را ثبت و دنبال کن.
                        </p>
                    </div>

                    <div className="flex w-fit items-center gap-2 rounded-2xl border border-[#E9E2EF] bg-white px-4 py-3 text-sm text-[#62527A]">
                        <CalendarDays size={18} />
                        {formatDate(new Date().toISOString())}
                    </div>
                </div>

                {/* Summary */}
                <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <SummaryCard
                        icon={<Milk size={21} />}
                        title="وعده‌های امروز"
                        value={String(breastEntries.length)}
                        unit="وعده"
                        color="purple"
                    />

                    <SummaryCard
                        icon={<Clock3 size={21} />}
                        title="مدت شیردهی"
                        value={`${Math.floor(totalDuration / 60)}`}
                        unit="دقیقه"
                        color="green"
                    />

                    <SummaryCard
                        icon={<Droplets size={21} />}
                        title="شیر دوشیده‌شده"
                        value={String(totalPumped)}
                        unit="میلی‌لیتر"
                        color="pink"
                    />

                    <SummaryCard
                        icon={<Activity size={21} />}
                        title="آخرین شیردهی"
                        value={
                            lastBreastEntry
                                ? formatTime(lastBreastEntry.date)
                                : "--:--"
                        }
                        unit="زمان ثبت‌شده"
                        color="orange"
                    />
                </section>

                {/* Main Grid */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">

                    {/* Breastfeeding Timer */}
                    <section className="overflow-hidden rounded-[28px] border border-[#E9E2EF] bg-white shadow-sm">
                        <div className="bg-gradient-to-l from-[#62527A] to-[#81709B] px-6 py-6 text-white sm:px-8">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="mb-2 text-sm text-white/75">
                                        ثبت وعده جدید
                                    </p>
                                    <h2 className="text-xl font-bold">
                                        شروع شیردهی
                                    </h2>
                                </div>

                                <div className="rounded-2xl bg-white/15 p-3">
                                    <Baby size={28} />
                                </div>
                            </div>

                            <p className="mt-3 max-w-md text-sm leading-7 text-white/80">
                                سمت شیردهی را انتخاب کن و تایمر را هنگام شروع تغذیه نوزاد فعال بساز.
                            </p>
                        </div>

                        <div className="p-5 sm:p-8">

                            <p className="mb-4 text-sm font-semibold">
                                انتخاب سمت شیردهی
                            </p>

                            <div className="grid grid-cols-3 gap-3">
                                {(
                                    [
                                        ["left", "سینه چپ"],
                                        ["right", "سینه راست"],
                                        ["both", "هر دو"],
                                    ] as [FeedingSide, string][]
                                ).map(([side, label]) => (
                                    <button
                                        key={side}
                                        type="button"
                                        disabled={isRunning}
                                        onClick={() => setSelectedSide(side)}
                                        className={`rounded-2xl border px-3 py-4 text-sm font-semibold transition ${selectedSide === side
                                                ? "border-[#62527A] bg-[#F1EDF6] text-[#62527A] ring-2 ring-[#62527A]/10"
                                                : "border-[#EEEAF1] bg-[#FBF9F6] text-[#77717D] hover:border-[#AFA0C8]"
                                            } disabled:cursor-not-allowed disabled:opacity-60`}
                                    >
                                        <div className="mb-2 flex justify-center">
                                            <Milk size={22} />
                                        </div>
                                        {label}
                                        {selectedSide === side && (
                                            <Check size={15} className="mx-auto mt-2" />
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="my-7 rounded-[24px] bg-[#FBF9F6] px-5 py-8 text-center">
                                <p className="mb-3 text-sm text-[#77717D]">
                                    مدت زمان شیردهی
                                </p>

                                <div
                                    className="text-5xl font-bold tracking-wider text-[#62527A] sm:text-6xl"
                                    dir="ltr"
                                >
                                    {formatDuration(elapsed)}
                                </div>

                                <p className="mt-3 text-xs text-[#99929F]">
                                    {isRunning
                                        ? "تایمر در حال شمارش است"
                                        : "برای ثبت مدت شیردهی، تایمر را شروع کن"}
                                </p>

                                <div className="mt-6 flex flex-wrap justify-center gap-3">
                                    {!isRunning ? (
                                        <button
                                            type="button"
                                            onClick={startSession}
                                            className="flex items-center gap-2 rounded-xl bg-[#62527A] px-7 py-3.5 font-semibold text-white transition hover:bg-[#514365]"
                                        >
                                            <Play size={18} />
                                            شروع شیردهی
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={stopSession}
                                            className="flex items-center gap-2 rounded-xl bg-[#9EB7A5] px-7 py-3.5 font-semibold text-[#25372B] transition hover:bg-[#8CA995]"
                                        >
                                            <Pause size={18} />
                                            پایان و ثبت وعده
                                        </button>
                                    )}

                                    {isRunning && (
                                        <button
                                            type="button"
                                            onClick={resetSession}
                                            className="flex items-center gap-2 rounded-xl border border-[#E8E1EC] px-5 py-3 text-sm text-[#77717D] hover:bg-[#FBF9F6]"
                                        >
                                            <RotateCcw size={17} />
                                            لغو
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="flex gap-3 rounded-2xl border border-[#E8E1EC] bg-[#FDFCFE] p-4">
                                <Info
                                    size={20}
                                    className="mt-0.5 shrink-0 text-[#62527A]"
                                />
                                <p className="text-xs leading-7 text-[#77717D]">
                                    مدت زمان ثبت‌شده تنها برای پیگیری شخصی است. طول هر وعده
                                    شیردهی در نوزادان متفاوت بوده و این تایمر معیار تشخیص
                                    کافی‌بودن شیر نیست.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Pumped Milk */}
                    <section className="rounded-[28px] border border-[#E9E2EF] bg-white p-5 shadow-sm sm:p-7">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <p className="mb-2 text-sm text-[#9A91A4]">
                                    ثبت مقدار شیر
                                </p>
                                <h2 className="text-xl font-bold">
                                    شیر دوشیده‌شده
                                </h2>
                            </div>

                            <div className="rounded-2xl bg-[#F0EBF5] p-3 text-[#62527A]">
                                {/* <Bottle size={25} /> */}
                            </div>
                        </div>

                        <div className="mb-5 rounded-2xl bg-[#FBF9F6] p-5">
                            <div className="mb-2 flex items-center gap-2 text-sm text-[#77717D]">
                                <Droplets size={18} className="text-[#AFA0C8]" />
                                مجموع شیر ثبت‌شده امروز
                            </div>

                            <div className="flex items-end gap-2">
                                <span className="text-4xl font-bold text-[#62527A]">
                                    {totalPumped}
                                </span>
                                <span className="mb-1 text-sm text-[#77717D]">
                                    میلی‌لیتر
                                </span>
                            </div>
                        </div>

                        {!showPumpingForm ? (
                            <button
                                type="button"
                                onClick={() => setShowPumpingForm(true)}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-5 py-3.5 font-semibold text-white transition hover:bg-[#514365]"
                            >
                                <Plus size={19} />
                                ثبت شیر دوشیده‌شده
                            </button>
                        ) : (
                            <form
                                onSubmit={addPumpedMilk}
                                className="space-y-4 rounded-2xl border border-[#E9E2EF] bg-[#FDFCFE] p-4"
                            >
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        مقدار شیر (میلی‌لیتر)
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        max="2000"
                                        required
                                        value={pumpedAmount}
                                        onChange={(e) => setPumpedAmount(e.target.value)}
                                        placeholder="مثلاً ۱۲۰"
                                        className="w-full rounded-xl border border-[#E8E1EC] bg-white px-4 py-3 outline-none transition focus:border-[#62527A]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        تاریخ ثبت
                                    </label>

                                    <input
                                        type="date"
                                        required
                                        max={getToday()}
                                        value={pumpedDate}
                                        onChange={(e) => setPumpedDate(e.target.value)}
                                        className="w-full rounded-xl border border-[#E8E1EC] bg-white px-4 py-3 outline-none focus:border-[#62527A]"
                                    />
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        className="flex-1 rounded-xl bg-[#62527A] py-3 text-sm font-semibold text-white hover:bg-[#514365]"
                                    >
                                        ذخیره
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setShowPumpingForm(false)}
                                        className="rounded-xl border border-[#E8E1EC] px-4 py-3 text-sm text-[#77717D]"
                                    >
                                        لغو
                                    </button>
                                </div>
                            </form>
                        )}

                        <div className="mt-7 border-t border-[#F0EDF2] pt-6">
                            <h3 className="mb-4 font-semibold">
                                آخرین ثبت‌های شیر دوشیده‌شده
                            </h3>

                            {pumpedEntries.length === 0 ? (
                                <EmptyState text="هنوز مقداری برای امروز ثبت نشده است." />
                            ) : (
                                <div className="space-y-3">
                                    {pumpedEntries.slice(0, 4).map((entry) => (
                                        <div
                                            key={entry.id}
                                            className="flex items-center justify-between rounded-xl bg-[#FBF9F6] p-3"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="rounded-xl bg-white p-2 text-[#AFA0C8]">
                                                    <Droplets size={19} />
                                                </div>

                                                <div>
                                                    <p className="text-sm font-semibold">
                                                        {entry.amount} میلی‌لیتر
                                                    </p>
                                                    <p className="mt-1 text-xs text-[#99929F]">
                                                        {formatTime(entry.date)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </section>
                </div>

                {/* History */}
                <section className="mt-7 rounded-[28px] border border-[#E9E2EF] bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <div className="mb-2 flex items-center gap-2 text-[#62527A]">
                                <History size={19} />
                                <span className="text-sm font-medium">
                                    تاریخچه ثبت‌ها
                                </span>
                            </div>

                            <h2 className="text-xl font-bold">
                                فعالیت‌های شیردهی
                            </h2>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {(
                                [
                                    ["all", "همه"],
                                    ["breast", "شیردهی"],
                                    ["pumped", "شیر دوشیده‌شده"],
                                ] as const
                            ).map(([tab, label]) => (
                                <button
                                    type="button"
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`rounded-xl px-4 py-2 text-sm transition ${activeTab === tab
                                            ? "bg-[#62527A] text-white"
                                            : "bg-[#F6F3F8] text-[#77717D] hover:bg-[#EEE9F3]"
                                        }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {!hydrated ? (
                        <div className="py-10 text-center text-sm text-[#99929F]">
                            در حال بارگذاری اطلاعات...
                        </div>
                    ) : filteredEntries.length === 0 ? (
                        <EmptyState text="هنوز اطلاعاتی ثبت نشده است. اولین وعده شیردهی خود را ثبت کن." />
                    ) : (
                        <div className="space-y-3">
                            {filteredEntries.map((entry) => (
                                <div
                                    key={entry.id}
                                    className="flex flex-col justify-between gap-3 rounded-2xl border border-[#F0EDF2] p-4 transition hover:bg-[#FDFCFE] sm:flex-row sm:items-center"
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className={`rounded-xl p-3 ${entry.type === "breast"
                                                    ? "bg-[#F0EBF5] text-[#62527A]"
                                                    : "bg-[#EAF1EC] text-[#6E967C]"
                                                }`}
                                        >
                                            {entry.type === "breast" ? (
                                                <Milk size={21} />
                                            ) : (
                                                <Droplets size={21} />
                                            )}
                                        </div>

                                        <div>
                                            <p className="font-semibold">
                                                {entry.type === "breast"
                                                    ? `شیردهی - ${sideLabels[entry.side || "left"]}`
                                                    : "شیر دوشیده‌شده"}
                                            </p>

                                            <p className="mt-1 text-xs text-[#99929F]">
                                                {formatDate(entry.date)}، ساعت{" "}
                                                {formatTime(entry.date)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                                        <div className="text-left">
                                            <p className="font-bold text-[#62527A]" dir="ltr">
                                                {entry.type === "breast"
                                                    ? formatDuration(entry.duration || 0)
                                                    : `${entry.amount} ml`}
                                            </p>

                                            <p className="mt-1 text-xs text-[#99929F]">
                                                {entry.type === "breast"
                                                    ? "مدت شیردهی"
                                                    : "مقدار شیر"}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => deleteEntry(entry.id)}
                                            aria-label="حذف ثبت"
                                            className="rounded-xl p-2 text-[#B5AAB9] transition hover:bg-red-50 hover:text-red-500"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Helpful information */}
                <section className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-[24px] border border-[#DDE8DF] bg-[#F1F6F2] p-5">
                        <div className="mb-3 flex items-center gap-2 text-[#64866D]">
                            <TrendingUp size={21} />
                            <h3 className="font-bold">نکته‌های مفید شیردهی</h3>
                        </div>

                        <ul className="space-y-2 text-sm leading-7 text-[#586D5D]">
                            <li>• نوزاد را مطابق نشانه‌های گرسنگی و نیازش شیر بده.</li>
                            <li>• هنگام شیردهی، وضعیت راحت و مناسب داشته باش.</li>
                            <li>• اگر درباره گرفتن درست سینه توسط نوزاد مشکل داری، از قابله کمک بگیر.</li>
                        </ul>
                    </div>

                    <div className="rounded-[24px] border border-[#E8DDE8] bg-[#F8F2F8] p-5">
                        <div className="mb-3 flex items-center gap-2 text-[#8A6688]">
                            <Info size={21} />
                            <h3 className="font-bold">چه زمانی مشوره بگیریم؟</h3>
                        </div>

                        <p className="text-sm leading-7 text-[#796A79]">
                            اگر نوزاد به‌خوبی شیر نمی‌خورد، پوشک‌های خیس او کمتر از معمول
                            شده، وزن نمی‌گیرد یا مادر درد شدید، تب یا سرخی و تورم سینه
                            دارد، با داکتر یا قابله مشوره کن. در صورت بی‌حالی شدید یا
                            مشکل تنفس نوزاد، فوراً کمک صحی بگیر.
                        </p>
                    </div>
                </section>

                <p className="mt-6 text-center text-xs leading-6 text-[#A49CA8]">
                    اطلاعات این صفحه در همین مرورگر ذخیره می‌شود. برای نگهداری اطلاعات
                    در حساب کاربری و همگام‌سازی میان دستگاه‌ها، باید بعداً به Supabase
                    وصل شود.
                </p>
            </div>
        </main>
    );
}

function SummaryCard({
    icon,
    title,
    value,
    unit,
    color,
}: {
    icon: React.ReactNode;
    title: string;
    value: string;
    unit: string;
    color: "purple" | "green" | "pink" | "orange";
}) {
    const colors = {
        purple: "bg-[#F0EBF5] text-[#62527A]",
        green: "bg-[#EAF1EC] text-[#6E967C]",
        pink: "bg-[#F8EDF3] text-[#B77C9B]",
        orange: "bg-[#FBF1E7] text-[#B78A57]",
    };

    return (
        <div className="rounded-[22px] border border-[#E9E2EF] bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-[#817A87]">{title}</p>
                <div className={`rounded-xl p-2.5 ${colors[color]}`}>
                    {icon}
                </div>
            </div>

            <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-[#302B36]">
                    {value}
                </span>
                <span className="mb-1 text-xs text-[#99929F]">{unit}</span>
            </div>
        </div>
    );
}

function EmptyState({ text }: { text: string }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl bg-[#FBF9F6] px-5 py-10 text-center">
            <div className="mb-3 rounded-2xl bg-white p-4 text-[#AFA0C8]">
                <Milk size={27} />
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#99929F]">
                {text}
            </p>
        </div>
    );
}
