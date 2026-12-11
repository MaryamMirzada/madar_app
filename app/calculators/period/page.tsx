
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    CalendarDays,
    Heart,
    Sparkles,
    CalendarCheck,
    Flower2,
    Droplets,
    Info,
    CheckCircle2,
    Clock3,
    RotateCcw,
} from "lucide-react";

// ----------------------------------
// DATE UTILITIES
// ----------------------------------

function parseDate(value: string): Date | null {
    if (!value) return null;

    const [year, month, day] = value.split("-").map(Number);

    if (!year || !month || !day) return null;

    const date = new Date(year, month - 1, day);

    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return null;
    }

    return date;
}

function addDays(date: Date, days: number) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

function formatDate(date: Date) {
    return new Intl.DateTimeFormat("fa-AF-u-ca-persian", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(date);
}

function formatShortDate(date: Date) {
    return new Intl.DateTimeFormat("fa-AF-u-ca-persian", {
        day: "numeric",
        month: "short",
    }).format(date);
}

// ----------------------------------
// MAIN PAGE
// ----------------------------------

export default function PeriodCalculatorPage() {
    const [lastPeriod, setLastPeriod] = useState("");
    const [cycleLength, setCycleLength] = useState("28");
    const [bleedingDays, setBleedingDays] = useState("5");

    const cycle = Number(cycleLength);
    const bleeding = Number(bleedingDays);

    const result = useMemo(() => {
        const startDate = parseDate(lastPeriod);

        if (
            !startDate ||
            !Number.isInteger(cycle) ||
            !Number.isInteger(bleeding) ||
            cycle < 21 ||
            cycle > 35 ||
            bleeding < 1 ||
            bleeding > 10 ||
            bleeding > cycle
        ) {
            return null;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (startDate > today) return null;

        // Next expected period
        const nextPeriod = addDays(startDate, cycle);

        // Estimated ovulation day
        // Cycle day 1 is the first day of menstruation
        const ovulationOffset = Math.max(0, cycle - 15);
        const ovulationDate = addDays(startDate, ovulationOffset);

        // Estimated fertile window
        const fertileStart = addDays(
            ovulationDate,
            -5
        );

        const fertileEnd = addDays(
            ovulationDate,
            1
        );

        return {
            startDate,
            nextPeriod,
            ovulationDate,
            fertileStart,
            fertileEnd,
            ovulationOffset,
            cycle,
            bleeding,
        };
    }, [lastPeriod, cycle, bleeding]);

    const calendarDays = useMemo(() => {
        if (!result) return [];

        return Array.from(
            { length: result.cycle + 1 },
            (_, index) => {
                const date = addDays(result.startDate, index);

                const isPeriod = index < result.bleeding;

                const isOvulation =
                    index === result.ovulationOffset;

                const isFertile =
                    date >= result.fertileStart &&
                    date <= result.fertileEnd;

                return {
                    date,
                    day: index + 1,
                    isPeriod,
                    isOvulation,
                    isFertile,
                    isNextPeriod: index === result.cycle,
                };
            }
        );
    }, [result]);

    const today = new Date();
    const todayValue = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
    ].join("-");

    const isValidInput =
        lastPeriod &&
        cycle >= 21 &&
        cycle <= 35 &&
        bleeding >= 1 &&
        bleeding <= 10 &&
        bleeding <= cycle;

    const resetForm = () => {
        setLastPeriod("");
        setCycleLength("28");
        setBleedingDays("5");
    };

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] text-[#302B36]"
        >
            <div className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8">

                {/* TOP NAVIGATION */}

                <div className="mb-8 flex items-center justify-between">
                    <Link
                        href="/calculators"
                        className="flex items-center gap-2 text-sm text-[#77717D] transition hover:text-[#62527A]"
                    >
                        <ArrowRight size={18} />
                        بازگشت به محاسبه‌گرها
                    </Link>

                    <span className="text-xs font-medium tracking-wide text-[#AFA0C8]">
                        MADAR / PERIOD TRACKER
                    </span>
                </div>

                {/* PAGE HEADER */}

                <section className="mb-10">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0EAF4] text-[#62527A]">
                        <CalendarDays size={25} />
                    </div>

                    <h1 className="text-2xl font-bold leading-relaxed sm:text-3xl">
                        محاسبه‌گر دوره قاعدگی
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-8 text-[#89838E]">
                        با وارد کردن معلومات دوره قاعدگی خود، زمان احتمالی
                        دوره بعدی و روزهای باروری را تخمین بزنید.
                    </p>
                </section>

                {/* FORM */}

                <section className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">

                    <div className="h-fit rounded-3xl border border-[#EAE5DF] bg-white p-5 sm:p-7">

                        <div className="mb-7 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold">
                                    معلومات دوره شما
                                </h2>
                                <p className="mt-2 text-xs text-[#98919B]">
                                    معلومات زیر را با دقت وارد کنید.
                                </p>
                            </div>

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F0F6] text-[#62527A]">
                                <Flower2 size={21} />
                            </div>
                        </div>

                        <div className="space-y-6">

                            {/* LAST PERIOD */}

                            <div>
                                <label className="mb-3 block text-sm font-semibold">
                                    نخستین روز آخرین قاعدگی
                                </label>

                                <div className="relative">
                                    <CalendarDays
                                        size={19}
                                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                                    />

                                    <input
                                        type="date"
                                        value={lastPeriod}
                                        max={todayValue}
                                        onChange={(e) =>
                                            setLastPeriod(e.target.value)
                                        }
                                        className="w-full rounded-xl border border-[#EAE5DF] bg-[#FBF9F6] py-4 pl-4 pr-12 text-sm outline-none transition focus:border-[#AFA0C8] focus:ring-2 focus:ring-[#AFA0C8]/10"
                                    />
                                </div>

                                <p className="mt-2 text-xs leading-6 text-[#98919B]">
                                    روزی را انتخاب کنید که خون‌ریزی قاعدگی آغاز شده است.
                                </p>
                            </div>

                            {/* CYCLE LENGTH */}

                            <div>
                                <div className="mb-3 flex items-center justify-between">
                                    <label className="text-sm font-semibold">
                                        طول دوره قاعدگی
                                    </label>

                                    <span className="rounded-lg bg-[#F1EDF5] px-3 py-1.5 text-sm font-bold text-[#62527A]">
                                        {cycleLength || "—"} روز
                                    </span>
                                </div>

                                <input
                                    type="range"
                                    min="21"
                                    max="35"
                                    step="1"
                                    value={cycleLength}
                                    onChange={(e) =>
                                        setCycleLength(e.target.value)
                                    }
                                    className="w-full cursor-pointer accent-[#62527A]"
                                />

                                <div className="mt-2 flex justify-between text-xs text-[#98919B]">
                                    <span>۲۱ روز</span>
                                    <span>۳۵ روز</span>
                                </div>

                                <p className="mt-3 text-xs leading-6 text-[#98919B]">
                                    تعداد روزها از نخستین روز یک قاعدگی تا نخستین روز قاعدگی بعدی است.
                                </p>
                            </div>

                            {/* BLEEDING DAYS */}

                            <div>
                                <label className="mb-3 block text-sm font-semibold">
                                    مدت خون‌ریزی قاعدگی
                                </label>

                                <select
                                    value={bleedingDays}
                                    onChange={(e) =>
                                        setBleedingDays(e.target.value)
                                    }
                                    className="w-full rounded-xl border border-[#EAE5DF] bg-[#FBF9F6] px-4 py-4 text-sm outline-none transition focus:border-[#AFA0C8]"
                                >
                                    {Array.from(
                                        { length: 10 },
                                        (_, i) => i + 1
                                    ).map((day) => (
                                        <option key={day} value={day}>
                                            {day} روز
                                        </option>
                                    ))}
                                </select>

                                <p className="mt-2 text-xs text-[#98919B]">
                                    معمولاً چند روز خون‌ریزی دارید؟
                                </p>
                            </div>

                            {/* VALIDATION */}

                            {lastPeriod && !result && (
                                <div className="rounded-xl bg-red-50 p-3 text-xs leading-6 text-red-600">
                                    لطفاً تاریخ گذشته و طول دوره بین ۲۱ تا ۳۵ روز و مدت خون‌ریزی معتبر را وارد کنید.
                                </div>
                            )}

                            {/* BUTTON */}

                            <button
                                type="button"
                                disabled={!result}
                                onClick={() => {
                                    document
                                        .getElementById("period-results")
                                        ?.scrollIntoView({
                                            behavior: "smooth",
                                        });
                                }}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] py-4 text-sm font-semibold text-white transition hover:bg-[#514367] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <Sparkles size={18} />
                                محاسبه دوره قاعدگی
                            </button>

                            <button
                                type="button"
                                onClick={resetForm}
                                className="flex w-full items-center justify-center gap-2 py-2 text-xs text-[#89838E] transition hover:text-[#62527A]"
                            >
                                <RotateCcw size={14} />
                                پاک کردن معلومات
                            </button>

                        </div>
                    </div>

                    {/* INTRO / RESULT SIDE */}

                    <div className="space-y-5">

                        {!result ? (
                            <>
                                <div className="rounded-3xl bg-[#62527A] p-7 text-white sm:p-9">
                                    <div className="mb-8 flex items-center justify-between">
                                        <span className="text-xs text-white/70">
                                            MADAR WOMEN'S HEALTH
                                        </span>
                                        <Heart size={22} />
                                    </div>

                                    <h2 className="text-2xl font-bold leading-relaxed">
                                        شناخت چرخه بدن،
                                        <br />
                                        مراقبت بهتر از سلامت
                                    </h2>

                                    <p className="mt-4 text-sm leading-8 text-white/75">
                                        با پیگیری منظم دوره قاعدگی می‌توانید
                                        تغییرات چرخه بدن خود را بهتر بشناسید
                                        و معلومات مفیدی برای مراقبت از سلامت
                                        خود داشته باشید.
                                    </p>

                                    <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                                        <CalendarCheck size={23} />
                                        <p className="text-xs leading-6 text-white/90">
                                            معلومات خود را وارد کنید تا نتیجه محاسبه برای شما نمایش داده شود.
                                        </p>
                                    </div>
                                </div>

                                <div className="rounded-3xl border border-[#EAE5DF] bg-white p-6">
                                    <div className="flex items-start gap-3">
                                        <Info className="mt-1 shrink-0 text-[#9EB7A5]" size={20} />
                                        <div>
                                            <h3 className="text-sm font-bold">
                                                درباره محاسبه دوره قاعدگی
                                            </h3>
                                            <p className="mt-2 text-xs leading-7 text-[#89838E]">
                                                طول دوره قاعدگی در افراد متفاوت است.
                                                برای تخمین بهتر، معلومات چند دوره گذشته
                                                می‌تواند مفید باشد.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div
                                id="period-results"
                                className="space-y-5"
                            >

                                {/* NEXT PERIOD RESULT */}

                                <div className="rounded-3xl bg-[#62527A] p-7 text-white">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-white/70">
                                            تاریخ احتمالی قاعدگی بعدی
                                        </span>
                                        <CalendarCheck size={22} />
                                    </div>

                                    <h2 className="mt-6 text-3xl font-bold">
                                        {formatDate(result.nextPeriod)}
                                    </h2>

                                    <p className="mt-3 text-sm text-white/75">
                                        براساس طول دوره ثبت‌شده شما
                                    </p>
                                </div>

                                {/* OVULATION */}

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="rounded-2xl border border-[#EAE5DF] bg-white p-5">
                                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4EEF6] text-[#987B9F]">
                                            <Flower2 size={21} />
                                        </div>

                                        <p className="text-xs text-[#89838E]">
                                            تخمک‌گذاری احتمالی
                                        </p>

                                        <p className="mt-3 text-sm font-bold leading-7">
                                            {formatDate(result.ovulationDate)}
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-[#EAE5DF] bg-white p-5">
                                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5EFE9] text-[#B28A68]">
                                            <Droplets size={21} />
                                        </div>

                                        <p className="text-xs text-[#89838E]">
                                            روزهای احتمالی باروری
                                        </p>

                                        <p className="mt-3 text-sm font-bold leading-7">
                                            {formatShortDate(result.fertileStart)}
                                            {" تا "}
                                            {formatShortDate(result.fertileEnd)}
                                        </p>
                                    </div>
                                </div>

                                {/* CYCLE INFORMATION */}

                                <div className="rounded-2xl border border-[#EAE5DF] bg-white p-5">
                                    <h3 className="mb-5 text-sm font-bold">
                                        خلاصه دوره شما
                                    </h3>

                                    <div className="space-y-4 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-[#89838E]">
                                                طول دوره
                                            </span>
                                            <span className="font-semibold">
                                                {result.cycle} روز
                                            </span>
                                        </div>

                                        <div className="flex justify-between">
                                            <span className="text-[#89838E]">
                                                مدت خون‌ریزی
                                            </span>
                                            <span className="font-semibold">
                                                {result.bleeding} روز
                                            </span>
                                        </div>

                                        <div className="flex justify-between">
                                            <span className="text-[#89838E]">
                                                روز تخمک‌گذاری در چرخه
                                            </span>
                                            <span className="font-semibold">
                                                {result.ovulationOffset + 1}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        )}

                    </div>
                </section>

                {/* CALENDAR */}

                {result && (
                    <section className="mt-12">

                        <div className="mb-6">
                            <h2 className="text-xl font-bold">
                                تقویم دوره قاعدگی
                            </h2>
                            <p className="mt-2 text-xs leading-7 text-[#89838E]">
                                نمایش روزهای احتمالی دوره، باروری و تخمک‌گذاری.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-[#EAE5DF] bg-white p-5 sm:p-7">

                            <div className="mb-6 flex flex-wrap gap-4 text-xs">

                                <div className="flex items-center gap-2">
                                    <span className="h-3 w-3 rounded-full bg-[#DDA5AD]" />
                                    قاعدگی
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="h-3 w-3 rounded-full bg-[#D9C9E8]" />
                                    روزهای احتمالی باروری
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="h-3 w-3 rounded-full bg-[#62527A]" />
                                    تخمک‌گذاری احتمالی
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="h-3 w-3 rounded-full border border-[#9EB7A5]" />
                                    قاعدگی بعدی
                                </div>
                            </div>

                            <div className="grid grid-cols-5 gap-2 sm:grid-cols-7">
                                {calendarDays.map((item) => {
                                    let background = "bg-[#FBF9F6]";
                                    let textColor = "text-[#62527A]";
                                    let border = "border-transparent";

                                    if (item.isPeriod) {
                                        background = "bg-[#F8E9EB]";
                                        textColor = "text-[#A65E6C]";
                                    }

                                    if (item.isFertile) {
                                        background = "bg-[#F0EAF5]";
                                        textColor = "text-[#80669A]";
                                    }

                                    if (item.isOvulation) {
                                        background = "bg-[#62527A]";
                                        textColor = "text-white";
                                    }

                                    if (item.isNextPeriod) {
                                        background = "bg-white";
                                        textColor = "text-[#769786]";
                                        border = "border-[#9EB7A5]";
                                    }

                                    return (
                                        <div
                                            key={item.day}
                                            className={`flex min-h-[75px] flex-col items-center justify-center rounded-xl border ${border} ${background} ${textColor}`}
                                        >
                                            <span className="text-sm font-bold">
                                                {formatShortDate(item.date)}
                                            </span>

                                            <span className="mt-2 text-[10px] opacity-75">
                                                {item.isNextPeriod
                                                    ? "قاعدگی بعدی"
                                                    : item.isOvulation
                                                        ? "تخمک‌گذاری"
                                                        : item.isPeriod
                                                            ? "قاعدگی"
                                                            : item.isFertile
                                                                ? "باروری"
                                                                : `روز ${item.day}`}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                        </div>
                    </section>
                )}

                {/* HEALTH NOTE */}

                <section className="mt-8 rounded-2xl border border-[#EAE5DF] bg-white p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                        <div className="mt-1 text-[#9EB7A5]">
                            <Info size={21} />
                        </div>

                        <div>
                            <h3 className="text-sm font-bold">
                                نکته مهم صحی
                            </h3>

                            <p className="mt-2 text-xs leading-7 text-[#89838E]">
                                این محاسبات براساس طول معمول دوره قاعدگی تخمین زده
                                می‌شوند و تاریخ دقیق تخمک‌گذاری یا باروری را تعیین
                                نمی‌کنند. حتی در دوره‌های منظم نیز زمان تخمک‌گذاری
                                ممکن است تغییر کند. از این محاسبه‌گر برای جلوگیری
                                از بارداری استفاده نکنید. اگر دوره‌های شما نامنظم
                                است یا تغییرات غیرمعمول دارید، با داکتر یا قابله
                                مشوره کنید.
                            </p>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    );
}
