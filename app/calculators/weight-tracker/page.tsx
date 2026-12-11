
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Activity,
    ArrowLeft,
    ArrowRight,
    Baby,
    CalendarDays,
    CheckCircle2,
    ClipboardList,
    HeartPulse,
    Info,
    Plus,
    Scale,
    ShieldAlert,
    Trash2,
    TrendingUp,
    Weight,
} from "lucide-react";

type WeightEntry = {
    id: string;
    weight: number;
    week: number;
    date: string;
};

const STORAGE_KEY = "madar-pregnancy-weight-history";

function getToday() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getBMI(weight: number, height: number) {
    if (!weight || !height) return 0;

    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
}

function getBMICategory(bmi: number) {
    if (bmi < 18.5) {
        return {
            label: "کم‌وزن",
            color: "#728F7C",
            description: "وزن پیش از بارداری پایین‌تر از محدوده معمول بوده است.",
            range: "۱۲٫۵ تا ۱۸ کیلوگرام",
            min: 12.5,
            max: 18,
        };
    }

    if (bmi < 25) {
        return {
            label: "وزن معمول",
            color: "#728F7C",
            description: "وزن پیش از بارداری در محدوده معمول قرار داشته است.",
            range: "۱۱٫۵ تا ۱۶ کیلوگرام",
            min: 11.5,
            max: 16,
        };
    }

    if (bmi < 30) {
        return {
            label: "اضافه‌وزن",
            color: "#A27C55",
            description: "وزن پیش از بارداری بالاتر از محدوده معمول بوده است.",
            range: "۷ تا ۱۱٫۵ کیلوگرام",
            min: 7,
            max: 11.5,
        };
    }

    return {
        label: "چاقی",
        color: "#B56C74",
        description: "وزن پیش از بارداری در محدوده چاقی قرار داشته است.",
        range: "۵ تا ۹ کیلوگرام",
        min: 5,
        max: 9,
    };
}

function formatDate(date: string) {
    return new Date(`${date}T12:00:00`).toLocaleDateString("fa-AF", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

function WeightChart({ entries }: { entries: WeightEntry[] }) {
    const sorted = [...entries].sort(
        (a, b) =>
            new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    if (sorted.length === 0) {
        return (
            <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl bg-[#FBF9F6] px-5 text-center">
                <TrendingUp size={32} className="text-[#AFA0C8]" />
                <p className="mt-4 text-sm font-semibold">
                    هنوز معلوماتی برای نمایش نمودار وجود ندارد.
                </p>
                <p className="mt-2 text-xs text-[#958C9C]">
                    پس از ثبت وزن، نمودار تغییرات در این قسمت نمایش داده می‌شود.
                </p>
            </div>
        );
    }

    const weights = sorted.map((entry) => entry.weight);
    const minWeight = Math.min(...weights) - 2;
    const maxWeight = Math.max(...weights) + 2;
    const range = Math.max(maxWeight - minWeight, 1);

    const width = 600;
    const height = 220;
    const paddingX = 35;
    const paddingY = 25;

    const points = sorted.map((entry, index) => {
        const x =
            sorted.length === 1
                ? width / 2
                : paddingX +
                (index / (sorted.length - 1)) * (width - paddingX * 2);

        const y =
            height -
            paddingY -
            ((entry.weight - minWeight) / range) *
            (height - paddingY * 2);

        return { x, y, entry };
    });

    const linePoints = points
        .map((point) => `${point.x},${point.y}`)
        .join(" ");

    return (
        <div className="overflow-hidden rounded-2xl bg-[#FBF9F6] p-3 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-semibold text-[#62527A]">
                    روند تغییرات وزن
                </p>
                <span className="text-[10px] text-[#958C9C]">
                    وزن به کیلوگرام
                </span>
            </div>

            <svg
                viewBox={`0 0 ${width} ${height}`}
                className="h-auto w-full"
                role="img"
                aria-label="نمودار تغییرات وزن مادر"
            >
                {[0, 1, 2, 3].map((line) => {
                    const y =
                        paddingY +
                        (line / 3) * (height - paddingY * 2);

                    return (
                        <line
                            key={line}
                            x1={paddingX}
                            x2={width - paddingX}
                            y1={y}
                            y2={y}
                            stroke="#E8E1EC"
                            strokeDasharray="4 5"
                        />
                    );
                })}

                {points.length > 1 && (
                    <polyline
                        points={linePoints}
                        fill="none"
                        stroke="#62527A"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                )}

                {points.map((point) => (
                    <g key={point.entry.id}>
                        <circle
                            cx={point.x}
                            cy={point.y}
                            r="7"
                            fill="#FBF9F6"
                            stroke="#62527A"
                            strokeWidth="4"
                        />
                        <text
                            x={point.x}
                            y={Math.max(point.y - 15, 13)}
                            textAnchor="middle"
                            fontSize="12"
                            fill="#62527A"
                            fontWeight="bold"
                        >
                            {point.entry.weight}
                        </text>
                    </g>
                ))}
            </svg>

            <div className="mt-2 flex flex-wrap justify-center gap-3">
                {sorted.map((entry) => (
                    <span
                        key={entry.id}
                        className="rounded-lg bg-white px-2 py-1 text-[10px] text-[#82788E]"
                    >
                        هفته {entry.week}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default function WeightTrackerPage() {
    const [height, setHeight] = useState("");
    const [startingWeight, setStartingWeight] = useState("");
    const [currentWeight, setCurrentWeight] = useState("");
    const [currentWeek, setCurrentWeek] = useState("20");
    const [entryDate, setEntryDate] = useState(getToday());
    const [entries, setEntries] = useState<WeightEntry[]>([]);
    const [hydrated, setHydrated] = useState(false);
    const [error, setError] = useState("");
    const [showGuide, setShowGuide] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved) {
                const data = JSON.parse(saved);

                if (Array.isArray(data)) {
                    setEntries(data);
                }
            }

            const savedProfile = localStorage.getItem(
                `${STORAGE_KEY}-profile`
            );

            if (savedProfile) {
                const profile = JSON.parse(savedProfile);
                setHeight(profile.height ?? "");
                setStartingWeight(profile.startingWeight ?? "");
                setCurrentWeek(profile.currentWeek ?? "20");
            }
        } catch {
            console.error("Could not load weight history.");
        }

        setHydrated(true);
    }, []);

    const saveEntries = (updated: WeightEntry[]) => {
        setEntries(updated);

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
            console.error("Could not save weight history.");
        }
    };

    const saveProfile = () => {
        try {
            localStorage.setItem(
                `${STORAGE_KEY}-profile`,
                JSON.stringify({
                    height,
                    startingWeight,
                    currentWeek,
                })
            );
        } catch {
            console.error("Could not save profile.");
        }
    };

    const heightNumber = Number(height);
    const startingNumber = Number(startingWeight);
    const currentNumber = Number(currentWeight);
    const weekNumber = Number(currentWeek);

    const validProfile =
        heightNumber >= 100 &&
        heightNumber <= 220 &&
        startingNumber >= 25 &&
        startingNumber <= 250;

    const bmi = validProfile
        ? getBMI(startingNumber, heightNumber)
        : 0;

    const bmiCategory = bmi > 0 ? getBMICategory(bmi) : null;

    const latestEntry = useMemo(() => {
        if (entries.length === 0) return null;

        return [...entries].sort(
            (a, b) =>
                new Date(b.date).getTime() - new Date(a.date).getTime()
        )[0];
    }, [entries]);

    const gain =
        latestEntry && startingNumber > 0
            ? latestEntry.weight - startingNumber
            : null;

    const remainingRange =
        bmiCategory && gain !== null
            ? bmiCategory.max - gain
            : null;

    const addEntry = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        if (!validProfile) {
            setError("لطفاً قد و وزن پیش از بارداری را درست وارد کنید.");
            return;
        }

        if (
            !currentNumber ||
            currentNumber < 25 ||
            currentNumber > 250
        ) {
            setError("لطفاً وزن فعلی را به شکل درست وارد کنید.");
            return;
        }

        if (
            !Number.isInteger(weekNumber) ||
            weekNumber < 1 ||
            weekNumber > 42
        ) {
            setError("هفته بارداری باید از ۱ تا ۴۲ باشد.");
            return;
        }

        if (!entryDate) {
            setError("لطفاً تاریخ ثبت وزن را انتخاب کنید.");
            return;
        }

        const entry: WeightEntry = {
            id: `${Date.now()}`,
            weight: currentNumber,
            week: weekNumber,
            date: entryDate,
        };

        const updated = [...entries, entry].sort(
            (a, b) =>
                new Date(a.date).getTime() - new Date(b.date).getTime()
        );

        saveEntries(updated);
        saveProfile();
        setCurrentWeight("");
        setCurrentWeek(String(weekNumber));
        setEntryDate(getToday());
    };

    const deleteEntry = (id: string) => {
        saveEntries(entries.filter((entry) => entry.id !== id));
    };

    const totalGain =
        latestEntry && startingNumber > 0
            ? latestEntry.weight - startingNumber
            : null;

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
                            پیگیری افزایش وزن
                        </span>
                    </div>

                    <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                        <div>
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white/70 px-4 py-2 text-xs text-[#62527A]">
                                <Scale size={15} />
                                پیگیری وزن در دوران بارداری
                            </div>

                            <h1 className="text-3xl font-bold leading-[1.7] sm:text-4xl lg:text-5xl">
                                افزایش وزن
                                <span className="block text-[#62527A]">
                                    سالم در بارداری
                                </span>
                            </h1>

                            <p className="mt-5 max-w-xl text-sm leading-8 text-[#827A88] sm:text-base">
                                وزن خود را در هفته‌های مختلف بارداری ثبت کنید،
                                تغییرات آن را ببینید و با معلومات عمومی درباره
                                افزایش وزن مناسب آشنا شوید.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-5 text-xs text-[#82788A]">
                                <div className="flex items-center gap-2">
                                    <Weight size={17} className="text-[#728F7C]" />
                                    ثبت وزن
                                </div>
                                <div className="flex items-center gap-2">
                                    <TrendingUp size={17} className="text-[#728F7C]" />
                                    نمودار تغییرات
                                </div>
                                <div className="flex items-center gap-2">
                                    {/* <History size={17} className="text-[#728F7C]" /> */}
                                    تاریخچه وزن
                                </div>
                            </div>
                        </div>

                        <div className="mx-auto w-full max-w-sm">
                            <div className="rounded-[2rem] border border-white bg-white/85 p-7 shadow-[0_20px_60px_rgba(72,57,91,0.08)]">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-bold">رشد سالم مادر</p>
                                        <p className="mt-1 text-xs text-[#958C9C]">
                                            ثبت تغییرات وزن
                                        </p>
                                    </div>
                                    <div className="rounded-2xl bg-[#F0ECF5] p-3 text-[#62527A]">
                                        <Baby size={27} />
                                    </div>
                                </div>

                                <div className="my-8 flex justify-center">
                                    <div className="flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-[#F0ECF5] bg-[#FBF9F6]">
                                        <div className="text-center">
                                            <Scale
                                                size={35}
                                                className="mx-auto text-[#62527A]"
                                            />
                                            <p className="mt-3 text-sm font-bold text-[#62527A]">
                                                سلامت مادر
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-2xl bg-[#EDF3EF] p-4">
                                    <div className="flex items-center gap-2 text-[#728F7C]">
                                        <CheckCircle2 size={17} />
                                        <p className="text-xs font-semibold">
                                            هر تغییر را ثبت کنید
                                        </p>
                                    </div>
                                    <p className="mt-2 text-xs leading-7 text-[#7C8B7E]">
                                        ثبت منظم وزن به شما کمک می‌کند روند تغییرات را
                                        بهتر با داکتر یا قابله شریک سازید.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* IMPORTANT NOTE */}
            <section className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="flex items-start gap-3 rounded-2xl border border-[#E8DCC8] bg-[#FAF4E9] p-5">
                    <Info
                        size={22}
                        className="mt-1 shrink-0 text-[#A27C55]"
                    />
                    <div>
                        <h2 className="text-sm font-bold text-[#987348]">
                            پیش از استفاده بدانید
                        </h2>
                        <p className="mt-2 text-xs leading-7 text-[#927D62]">
                            راهنمای افزایش وزن این صفحه برای بارداری یک‌قلویی و
                            بزرگ‌سالان طراحی شده است. در بارداری دوقلویی یا چندقلویی،
                            سن زیر ۱۸ سال، یا شرایط طبی خاص، مقدار مناسب افزایش وزن
                            باید با داکتر یا قابله تعیین شود.
                        </p>
                    </div>
                </div>
            </section>

            {/* PROFILE AND BMI */}
            <section className="mx-auto mt-8 grid max-w-6xl gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr]">
                <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-5 shadow-[0_12px_40px_rgba(72,57,91,0.05)] sm:p-7">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-[#9A89B0]">
                                معلومات اولیه
                            </p>
                            <h2 className="mt-2 text-xl font-bold">
                                مشخصات مادر
                            </h2>
                        </div>
                        <div className="rounded-2xl bg-[#F0ECF5] p-3 text-[#62527A]">
                            <ClipboardList size={23} />
                        </div>
                    </div>

                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-xs font-semibold text-[#62527A]">
                                قد مادر (سانتی‌متر)
                            </label>
                            <input
                                type="number"
                                min="100"
                                max="220"
                                step="0.1"
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}
                                placeholder="مثلاً ۱۶۰"
                                className="w-full rounded-xl border border-[#EAE5EE] bg-[#FBF9F6] px-4 py-3 text-sm outline-none transition focus:border-[#AFA0C8]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-xs font-semibold text-[#62527A]">
                                وزن پیش از بارداری (کیلوگرام)
                            </label>
                            <input
                                type="number"
                                min="25"
                                max="250"
                                step="0.1"
                                value={startingWeight}
                                onChange={(e) => setStartingWeight(e.target.value)}
                                placeholder="مثلاً ۵۸"
                                className="w-full rounded-xl border border-[#EAE5EE] bg-[#FBF9F6] px-4 py-3 text-sm outline-none transition focus:border-[#AFA0C8]"
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={saveProfile}
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#514265]"
                    >
                        <CheckCircle2 size={16} />
                        ذخیره مشخصات مادر
                    </button>

                    {validProfile && bmiCategory && (
                        <div className="mt-6 rounded-2xl bg-[#FBF9F6] p-5">
                            <p className="text-xs text-[#958C9C]">
                                شاخص توده بدنی پیش از بارداری (BMI)
                            </p>

                            <div className="mt-3 flex items-center justify-between gap-3">
                                <p className="text-3xl font-bold text-[#62527A]">
                                    {bmi.toFixed(1)}
                                </p>
                                <span
                                    className="rounded-full px-4 py-2 text-xs font-semibold"
                                    style={{
                                        color: bmiCategory.color,
                                        backgroundColor: `${bmiCategory.color}18`,
                                    }}
                                >
                                    {bmiCategory.label}
                                </span>
                            </div>

                            <p className="mt-3 text-xs leading-7 text-[#82788A]">
                                {bmiCategory.description}
                            </p>
                        </div>
                    )}
                </div>

                {/* BMI GUIDE */}
                <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-[#EDF3EF] p-3 text-[#728F7C]">
                            <HeartPulse size={22} />
                        </div>
                        <div>
                            <h3 className="font-bold">راهنمای افزایش وزن</h3>
                            <p className="mt-1 text-xs text-[#958C9C]">
                                بر اساس BMI پیش از بارداری
                            </p>
                        </div>
                    </div>

                    {bmiCategory ? (
                        <>
                            <div className="mt-6 rounded-2xl bg-[#EDF3EF] p-5">
                                <p className="text-xs text-[#728F7C]">
                                    محدوده عمومی افزایش وزن در کل بارداری
                                </p>
                                <p className="mt-3 text-2xl font-bold text-[#587A61]">
                                    {bmiCategory.range}
                                </p>
                            </div>

                            <div className="mt-5 space-y-3">
                                <div className="flex justify-between text-xs">
                                    <span className="text-[#958C9C]">BMI مادر</span>
                                    <span className="font-semibold">{bmi.toFixed(1)}</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-[#958C9C]">محدوده BMI</span>
                                    <span className="font-semibold">
                                        {bmi < 18.5
                                            ? "کمتر از ۱۸٫۵"
                                            : bmi < 25
                                                ? "۱۸٫۵ تا ۲۴٫۹"
                                                : bmi < 30
                                                    ? "۲۵ تا ۲۹٫۹"
                                                    : "۳۰ یا بیشتر"}
                                    </span>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="mt-6 flex min-h-[190px] flex-col items-center justify-center rounded-2xl bg-[#FBF9F6] px-5 text-center">
                            <Info size={28} className="text-[#AFA0C8]" />
                            <p className="mt-4 text-sm font-semibold">
                                ابتدا قد و وزن پیش از بارداری را وارد کنید.
                            </p>
                            <p className="mt-2 text-xs leading-6 text-[#958C9C]">
                                سپس BMI و راهنمای عمومی افزایش وزن نمایش داده می‌شود.
                            </p>
                        </div>
                    )}

                    <p className="mt-5 text-[11px] leading-6 text-[#A39BAA]">
                        این محدوده‌ها بر اساس راهنمای عمومی بارداری یک‌قلویی
                        هستند و برای همه مادران به یک شکل قابل استفاده نیستند.
                    </p>
                </div>
            </section>

            {/* ADD WEIGHT */}
            <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-5 shadow-[0_12px_40px_rgba(72,57,91,0.05)] sm:p-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold text-[#9A89B0]">
                                ثبت معلومات جدید
                            </p>
                            <h2 className="mt-2 text-xl font-bold">
                                ثبت وزن فعلی
                            </h2>
                        </div>
                        <div className="rounded-2xl bg-[#F0ECF5] p-3 text-[#62527A]">
                            <Plus size={23} />
                        </div>
                    </div>

                    <form onSubmit={addEntry} className="mt-7">
                        <div className="grid gap-5 sm:grid-cols-3">
                            <div>
                                <label className="mb-2 block text-xs font-semibold text-[#62527A]">
                                    وزن فعلی (کیلوگرام)
                                </label>
                                <input
                                    type="number"
                                    min="25"
                                    max="250"
                                    step="0.1"
                                    value={currentWeight}
                                    onChange={(e) => setCurrentWeight(e.target.value)}
                                    placeholder="مثلاً ۶۲"
                                    className="w-full rounded-xl border border-[#EAE5EE] bg-[#FBF9F6] px-4 py-3 text-sm outline-none focus:border-[#AFA0C8]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-semibold text-[#62527A]">
                                    هفته بارداری
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    max="42"
                                    step="1"
                                    value={currentWeek}
                                    onChange={(e) => setCurrentWeek(e.target.value)}
                                    placeholder="مثلاً ۲۰"
                                    className="w-full rounded-xl border border-[#EAE5EE] bg-[#FBF9F6] px-4 py-3 text-sm outline-none focus:border-[#AFA0C8]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-semibold text-[#62527A]">
                                    تاریخ ثبت
                                </label>
                                <input
                                    type="date"
                                    value={entryDate}
                                    onChange={(e) => setEntryDate(e.target.value)}
                                    max={getToday()}
                                    className="w-full rounded-xl border border-[#EAE5EE] bg-[#FBF9F6] px-4 py-3 text-sm outline-none focus:border-[#AFA0C8]"
                                />
                            </div>
                        </div>

                        {error && (
                            <p className="mt-4 rounded-xl bg-[#FBF0F1] px-4 py-3 text-xs text-[#A65F68]">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#514265]"
                        >
                            <Plus size={18} />
                            ثبت وزن
                        </button>
                    </form>
                </div>
            </section>

            {/* SUMMARY */}
            <section className="mx-auto mt-8 grid max-w-6xl gap-5 px-5 sm:px-8 sm:grid-cols-3">
                <div className="rounded-[1.7rem] border border-[#ECE6F0] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-xs text-[#958C9C]">
                            وزن پیش از بارداری
                        </p>
                        <Weight size={20} className="text-[#AFA0C8]" />
                    </div>
                    <p className="mt-4 text-2xl font-bold text-[#62527A]">
                        {validProfile ? `${startingNumber} kg` : "—"}
                    </p>
                </div>

                <div className="rounded-[1.7rem] border border-[#ECE6F0] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-xs text-[#958C9C]">آخرین وزن ثبت‌شده</p>
                        <Scale size={20} className="text-[#AFA0C8]" />
                    </div>
                    <p className="mt-4 text-2xl font-bold text-[#62527A]">
                        {latestEntry ? `${latestEntry.weight} kg` : "—"}
                    </p>
                </div>

                <div className="rounded-[1.7rem] border border-[#ECE6F0] bg-white p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-xs text-[#958C9C]">
                            تغییر وزن از آغاز بارداری
                        </p>
                        <TrendingUp size={20} className="text-[#728F7C]" />
                    </div>
                    <p className="mt-4 text-2xl font-bold text-[#728F7C]">
                        {totalGain !== null
                            ? `${totalGain > 0 ? "+" : ""}${totalGain.toFixed(1)} kg`
                            : "—"}
                    </p>
                </div>
            </section>

            {/* CHART */}
            <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-5 sm:p-8">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold">
                                نمودار تغییرات وزن
                            </h2>
                            <p className="mt-2 text-xs text-[#958C9C]">
                                مقایسه وزن‌های ثبت‌شده در هفته‌های بارداری
                            </p>
                        </div>
                        <div className="rounded-xl bg-[#EDF3EF] p-3 text-[#728F7C]">
                            <TrendingUp size={22} />
                        </div>
                    </div>

                    <WeightChart entries={entries} />
                </div>
            </section>

            {/* HISTORY */}
            <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-5 sm:p-8">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold">تاریخچه وزن</h2>
                            <p className="mt-2 text-xs text-[#958C9C]">
                                {entries.length} ثبت انجام شده است.
                            </p>
                        </div>
                        <div className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                            <CalendarDays size={22} />
                        </div>
                    </div>

                    {!hydrated ? (
                        <p className="py-8 text-center text-xs text-[#958C9C]">
                            در حال بارگذاری...
                        </p>
                    ) : entries.length === 0 ? (
                        <div className="rounded-2xl bg-[#FBF9F6] px-5 py-12 text-center">
                            <Scale size={32} className="mx-auto text-[#AFA0C8]" />
                            <p className="mt-4 text-sm font-semibold">
                                هنوز وزنی ثبت نشده است.
                            </p>
                            <p className="mt-2 text-xs text-[#958C9C]">
                                اولین وزن خود را از بخش ثبت وزن وارد کنید.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {[...entries]
                                .sort(
                                    (a, b) =>
                                        new Date(b.date).getTime() -
                                        new Date(a.date).getTime()
                                )
                                .map((entry) => (
                                    <div
                                        key={entry.id}
                                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EEE9F0] bg-[#FBFAFC] p-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                                                <Scale size={20} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold">
                                                    {entry.weight} کیلوگرام
                                                </p>
                                                <p className="mt-1 text-xs text-[#958C9C]">
                                                    هفته {entry.week} بارداری
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <p className="text-xs text-[#958C9C]">
                                                {formatDate(entry.date)}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => deleteEntry(entry.id)}
                                                aria-label="حذف ثبت وزن"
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

            {/* GUIDE */}
            <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                <button
                    type="button"
                    onClick={() => setShowGuide(!showGuide)}
                    className="flex w-full items-center justify-between rounded-2xl border border-[#ECE6F0] bg-white p-5 text-right transition hover:bg-[#FAF8FC]"
                >
                    <span className="flex items-center gap-3">
                        <span className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                            <Info size={22} />
                        </span>
                        <span>
                            <span className="block text-sm font-bold">
                                معلومات درباره افزایش وزن در بارداری
                            </span>
                            <span className="mt-1 block text-xs text-[#958C9C]">
                                نکاتی درباره وزن مادر و سلامت جنین
                            </span>
                        </span>
                    </span>
                    <span className="text-xs font-semibold text-[#62527A]">
                        {showGuide ? "بستن" : "مطالعه"}
                    </span>
                </button>

                {showGuide && (
                    <div className="mt-3 rounded-2xl border border-[#ECE6F0] bg-white p-6">
                        <div className="space-y-5 text-xs leading-8 text-[#81788A]">
                            <div>
                                <h3 className="font-bold text-[#62527A]">
                                    چرا پیگیری وزن مهم است؟
                                </h3>
                                <p className="mt-2">
                                    تغییر وزن در دوران بارداری بخشی از روند رشد جنین،
                                    جفت، مایعات بدن و تغییرات طبیعی بدن مادر است.
                                    پیگیری وزن می‌تواند معلومات مفیدی برای بررسی‌های
                                    دوره‌ای صحی فراهم کند.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-bold text-[#62527A]">
                                    آیا هر هفته باید وزن افزایش یابد؟
                                </h3>
                                <p className="mt-2">
                                    نه لزوماً. تغییر وزن در هفته‌های مختلف یکسان نیست.
                                    حالت تهوع، اشتها، مایعات بدن و شرایط صحی می‌توانند
                                    بر وزن تأثیر بگذارند. داکتر یا قابله روند کلی را
                                    همراه با سایر معاینات بررسی می‌کند.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-bold text-[#62527A]">
                                    چه وقت باید به داکتر اطلاع دهیم؟
                                </h3>
                                <p className="mt-2">
                                    اگر افزایش یا کاهش وزن ناگهانی دارید، با داکتر یا
                                    قابله مشوره کنید. اگر افزایش ناگهانی وزن همراه با
                                    ورم صورت یا دست‌ها، سردرد شدید یا تاری دید باشد،
                                    فوراً ارزیابی صحی بگیرید.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* FOOTER WARNING */}
            <section className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
                <div className="rounded-[2rem] bg-[#62527A] p-6 text-white sm:p-8">
                    <div className="flex items-start gap-4">
                        <ShieldAlert size={25} className="mt-1 shrink-0" />
                        <div>
                            <h2 className="text-lg font-bold">
                                وزن مناسب برای هر مادر متفاوت است
                            </h2>
                            <p className="mt-3 text-xs leading-8 text-[#E7DFEF]">
                                این محاسبه‌گر برای آموزش و ثبت وزن است و نمی‌تواند
                                وضعیت صحی مادر یا رشد جنین را تشخیص دهد. برای ارزیابی
                                افزایش وزن، نتیجه را با داکتر یا قابله شریک سازید.
                                اگر بارداری چندقلویی دارید یا بیماری خاصی دارید،
                                به راهنمای شخصی متخصص صحی نیاز دارید.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#ECE6F0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-7 text-[#89818E]">
                        معلومات این صفحه فعلاً در مرورگر همین دستگاه ذخیره می‌شود.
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
        </main>
    );
}
