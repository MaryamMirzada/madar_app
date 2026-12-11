
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Baby,
    CalendarDays,
    CalendarCheck,
    Heart,
    Sparkles,
    Clock3,
    Info,
    RotateCcw,
    Flower2,
    CheckCircle2,
    HeartPulse,
    ChevronLeft,
} from "lucide-react";

// --------------------------------
// DATE UTILITIES
// --------------------------------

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

function differenceInDays(first: Date, second: Date) {
    const a = Date.UTC(
        first.getFullYear(),
        first.getMonth(),
        first.getDate()
    );

    const b = Date.UTC(
        second.getFullYear(),
        second.getMonth(),
        second.getDate()
    );

    return Math.floor((b - a) / 86400000);
}

function formatDate(date: Date) {
    return new Intl.DateTimeFormat("fa-AF-u-ca-persian", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(date);
}

// --------------------------------
// WEEKLY INFORMATION
// --------------------------------

const weeklyInfo: Record<number, {
    title: string;
    description: string;
    advice: string;
}> = {
    4: {
        title: "آغاز رشد جنین",
        description: "در این مرحله ساختارهای ابتدایی جنین در حال شکل‌گیری هستند.",
        advice: "برای تأیید بارداری و شروع مراقبت‌های صحی با مرکز صحی مشوره کنید.",
    },
    8: {
        title: "رشد ابتدایی اندام‌ها",
        description: "اندام‌های ابتدایی بدن و ساختارهای مهم جنین در حال رشد هستند.",
        advice: "تغذیه متوازن و مراقبت‌های منظم بارداری اهمیت دارند.",
    },
    12: {
        title: "پایان سه‌ماهه اول",
        description: "بخش بزرگی از ساختارهای اصلی بدن جنین شکل گرفته‌اند.",
        advice: "معاینات برنامه‌ریزی‌شده بارداری را ادامه دهید.",
    },
    16: {
        title: "رشد و حرکت",
        description: "بدن جنین به رشد خود ادامه می‌دهد و استخوان‌ها در حال تقویت هستند.",
        advice: "به تغذیه سالم و توصیه‌های قابله توجه کنید.",
    },
    20: {
        title: "میانه بارداری",
        description: "رشد بدن و اندام‌های جنین ادامه دارد و حرکت‌ها ممکن است احساس شوند.",
        advice: "معاینات دوران بارداری را به‌موقع انجام دهید.",
    },
    24: {
        title: "رشد بیشتر جنین",
        description: "سیستم‌های بدن جنین در حال رشد و تکامل هستند.",
        advice: "در مورد علایم خطر بارداری معلومات داشته باشید.",
    },
    28: {
        title: "آغاز سه‌ماهه سوم",
        description: "جنین به رشد و افزایش وزن ادامه می‌دهد.",
        advice: "برای مراقبت‌های سه‌ماهه سوم برنامه‌ریزی کنید.",
    },
    32: {
        title: "آمادگی برای تولد",
        description: "رشد مغز، ریه‌ها و دیگر اندام‌های جنین ادامه دارد.",
        advice: "در مورد برنامه زایمان با قابله مشوره کنید.",
    },
    36: {
        title: "نزدیک شدن به زایمان",
        description: "جنین به رشد خود ادامه می‌دهد و برای تولد آماده‌تر می‌شود.",
        advice: "وسایل ضروری مادر و نوزاد را آماده کنید.",
    },
    40: {
        title: "تاریخ احتمالی زایمان",
        description: "این هفته تاریخ احتمالی زایمان براساس محاسبه است.",
        advice: "مراقبت‌های صحی را ادامه دهید و با قابله در تماس باشید.",
    },
};

function getWeeklyInfo(week: number) {
    const available = Object.keys(weeklyInfo)
        .map(Number)
        .filter((item) => item <= week);

    const selected = available.length
        ? Math.max(...available)
        : 4;

    return weeklyInfo[selected];
}

// --------------------------------
// MAIN PAGE
// --------------------------------

export default function PregnancyCalculatorPage() {
    const [lastPeriod, setLastPeriod] = useState("");
    const [cycleLength, setCycleLength] = useState("28");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayValue = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
    ].join("-");

    const result = useMemo(() => {
        const startDate = parseDate(lastPeriod);
        const cycle = Number(cycleLength);

        if (
            !startDate ||
            startDate > today ||
            !Number.isInteger(cycle) ||
            cycle < 21 ||
            cycle > 35
        ) {
            return null;
        }

        const elapsedDays = differenceInDays(startDate, today);

        if (elapsedDays < 0 || elapsedDays > 294) {
            return null;
        }

        // Adjust estimate for cycle length.
        const adjustment = cycle - 28;

        const adjustedDays = elapsedDays - adjustment;

        if (adjustedDays < 0 || adjustedDays > 294) {
            return null;
        }

        const week = Math.floor(adjustedDays / 7);
        const day = adjustedDays % 7;

        const dueDate = addDays(
            startDate,
            280 + adjustment
        );

        const remainingDays = differenceInDays(
            today,
            dueDate
        ) * -1;

        const trimester =
            week < 13
                ? 1
                : week < 28
                    ? 2
                    : 3;

        const trimesterTitle =
            trimester === 1
                ? "سه‌ماهه اول"
                : trimester === 2
                    ? "سه‌ماهه دوم"
                    : "سه‌ماهه سوم";

        const progress = Math.min(
            100,
            Math.max(0, (adjustedDays / 280) * 100)
        );

        return {
            week,
            day,
            dueDate,
            remainingDays,
            trimester,
            trimesterTitle,
            progress,
            adjustedDays,
            startDate,
        };
    }, [lastPeriod, cycleLength]);

    const resetForm = () => {
        setLastPeriod("");
        setCycleLength("28");
    };

    const weekly = result
        ? getWeeklyInfo(Math.max(4, result.week))
        : null;

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] text-[#302B36]"
        >
            <div className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8">

                {/* NAVIGATION */}

                <div className="mb-8 flex items-center justify-between">
                    <Link
                        href="/calculators"
                        className="flex items-center gap-2 text-sm text-[#77717D] transition hover:text-[#62527A]"
                    >
                        <ArrowRight size={18} />
                        بازگشت به محاسبه‌گرها
                    </Link>

                    <span className="text-xs font-medium text-[#AFA0C8]">
                        MADAR / PREGNANCY TRACKER
                    </span>
                </div>

                {/* HEADER */}

                <section className="mb-10">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0EAF4] text-[#62527A]">
                        <Baby size={26} />
                    </div>

                    <h1 className="text-2xl font-bold leading-relaxed sm:text-3xl">
                        محاسبه‌گر بارداری
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-8 text-[#89838E]">
                        با وارد کردن تاریخ نخستین روز آخرین قاعدگی،
                        هفته بارداری، تاریخ احتمالی زایمان و مرحله
                        رشد جنین خود را مشاهده کنید.
                    </p>
                </section>

                {/* INPUT AND INTRO */}

                <section className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">

                    {/* FORM */}

                    <div className="h-fit rounded-3xl border border-[#EAE5DF] bg-white p-5 sm:p-7">

                        <div className="mb-7 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold">
                                    معلومات بارداری
                                </h2>
                                <p className="mt-2 text-xs text-[#98919B]">
                                    معلومات خود را وارد کنید.
                                </p>
                            </div>

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EDF5] text-[#62527A]">
                                <CalendarDays size={21} />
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
                                    تاریخ اولین روز آخرین خون‌ریزی قاعدگی خود را انتخاب کنید.
                                </p>
                            </div>

                            {/* CYCLE LENGTH */}

                            <div>
                                <div className="mb-3 flex items-center justify-between">
                                    <label className="text-sm font-semibold">
                                        طول معمول دوره قاعدگی
                                    </label>

                                    <span className="rounded-lg bg-[#F1EDF5] px-3 py-1.5 text-sm font-bold text-[#62527A]">
                                        {cycleLength} روز
                                    </span>
                                </div>

                                <input
                                    type="range"
                                    min="21"
                                    max="35"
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
                                    اگر طول دوره خود را نمی‌دانید، می‌توانید
                                    مقدار معمول ۲۸ روز را انتخاب کنید.
                                </p>
                            </div>

                            {/* ERROR */}

                            {lastPeriod && !result && (
                                <div className="rounded-xl bg-red-50 p-3 text-xs leading-6 text-red-600">
                                    تاریخ واردشده یا طول دوره معتبر نیست.
                                    تاریخ باید مربوط به ۴۲ هفته گذشته باشد
                                    و محاسبه باید در محدوده معتبر بارداری قرار گیرد.
                                </div>
                            )}

                            {/* CALCULATE */}

                            <button
                                type="button"
                                disabled={!result}
                                onClick={() =>
                                    document
                                        .getElementById("pregnancy-results")
                                        ?.scrollIntoView({
                                            behavior: "smooth",
                                        })
                                }
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] py-4 text-sm font-semibold text-white transition hover:bg-[#514367] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <Sparkles size={18} />
                                محاسبه سن بارداری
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

                    {/* INTRO / RESULT */}

                    <div className="space-y-5">

                        {!result ? (
                            <>
                                <div className="rounded-3xl bg-[#62527A] p-7 text-white sm:p-9">

                                    <div className="mb-8 flex items-center justify-between">
                                        <span className="text-xs text-white/70">
                                            MADAR MATERNITY CARE
                                        </span>
                                        <Heart size={22} />
                                    </div>

                                    <h2 className="text-2xl font-bold leading-relaxed">
                                        هر هفته،
                                        <br />
                                        یک قدم نزدیک‌تر به دیدار
                                    </h2>

                                    <p className="mt-4 text-sm leading-8 text-white/75">
                                        دوران بارداری یک مسیر شگفت‌انگیز است.
                                        با این ابزار می‌توانید مرحله بارداری
                                        خود را بشناسید و برای مراقبت بهتر
                                        برنامه‌ریزی کنید.
                                    </p>

                                    <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                                        <Baby size={24} />

                                        <p className="text-xs leading-6 text-white/90">
                                            تاریخ آخرین قاعدگی خود را وارد کنید
                                            تا معلومات بارداری شما محاسبه شود.
                                        </p>
                                    </div>
                                </div>

                                <div className="rounded-3xl border border-[#EAE5DF] bg-white p-6">
                                    <div className="flex items-start gap-3">
                                        <Info className="mt-1 shrink-0 text-[#9EB7A5]" size={20} />

                                        <div>
                                            <h3 className="text-sm font-bold">
                                                محاسبه سن بارداری چگونه است؟
                                            </h3>

                                            <p className="mt-2 text-xs leading-7 text-[#89838E]">
                                                سن بارداری معمولاً از نخستین روز آخرین
                                                قاعدگی محاسبه می‌شود. این روش یک تخمین
                                                است و ممکن است با سن تعیین‌شده توسط
                                                سونوگرافی تفاوت داشته باشد.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div
                                id="pregnancy-results"
                                className="space-y-5"
                            >

                                {/* MAIN RESULT */}

                                <div className="rounded-3xl bg-[#62527A] p-7 text-white">

                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-white/70">
                                            سن فعلی بارداری
                                        </span>
                                        <Baby size={23} />
                                    </div>

                                    <div className="mt-7 flex items-end gap-3">
                                        <div>
                                            <span className="text-5xl font-bold">
                                                {result.week}
                                            </span>
                                            <span className="mr-2 text-base text-white/80">
                                                هفته
                                            </span>
                                        </div>

                                        <span className="mb-1 text-sm text-white/80">
                                            و {result.day} روز
                                        </span>
                                    </div>

                                    <div className="mt-6">
                                        <div className="mb-2 flex justify-between text-xs text-white/70">
                                            <span>پیشرفت بارداری</span>
                                            <span>
                                                {Math.round(result.progress)}٪
                                            </span>
                                        </div>

                                        <div className="h-2 overflow-hidden rounded-full bg-white/20">
                                            <div
                                                className="h-full rounded-full bg-white transition-all duration-500"
                                                style={{
                                                    width: `${result.progress}%`,
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-5 flex items-center gap-2 text-xs text-white/80">
                                        <CheckCircle2 size={16} />
                                        {result.trimesterTitle}
                                    </div>
                                </div>

                                {/* DUE DATE */}

                                <div className="rounded-2xl border border-[#EAE5DF] bg-white p-5">

                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EDF5] text-[#62527A]">
                                            <CalendarCheck size={22} />
                                        </div>

                                        <div>
                                            <p className="text-xs text-[#89838E]">
                                                تاریخ احتمالی زایمان
                                            </p>

                                            <p className="mt-2 text-base font-bold">
                                                {formatDate(result.dueDate)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-5 border-t border-[#F0EDF2] pt-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-[#89838E]">
                                                وضعیت زمان زایمان
                                            </span>

                                            <span className="text-sm font-semibold text-[#62527A]">
                                                {result.remainingDays > 0
                                                    ? `${result.remainingDays} روز باقی‌مانده`
                                                    : result.remainingDays === 0
                                                        ? "امروز تاریخ احتمالی زایمان است"
                                                        : `${Math.abs(result.remainingDays)} روز از تاریخ احتمالی گذشته است`}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* TRIMESTER */}

                                <div className="rounded-2xl border border-[#EAE5DF] bg-white p-5">
                                    <p className="mb-4 text-sm font-bold">
                                        مرحله بارداری شما
                                    </p>

                                    <div className="grid grid-cols-3 gap-2">
                                        {[1, 2, 3].map((item) => (
                                            <div
                                                key={item}
                                                className={`rounded-xl p-3 text-center ${item === result.trimester
                                                        ? "bg-[#62527A] text-white"
                                                        : "bg-[#F7F5F3] text-[#A29BA6]"
                                                    }`}
                                            >
                                                <span className="block text-xs">
                                                    سه‌ماهه
                                                </span>
                                                <span className="mt-2 block text-lg font-bold">
                                                    {item}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        )}

                    </div>
                </section>

                {/* WEEKLY DEVELOPMENT */}

                {result && weekly && (
                    <section className="mt-12">

                        <div className="mb-6">
                            <span className="text-xs font-medium text-[#9EB7A5]">
                                YOUR BABY'S DEVELOPMENT
                            </span>

                            <h2 className="mt-2 text-xl font-bold">
                                رشد جنین در هفته {result.week}
                            </h2>
                        </div>

                        <div className="rounded-3xl border border-[#EAE5DF] bg-white p-6 sm:p-8">

                            <div className="flex items-start gap-4">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F1EDF5] text-[#62527A]">
                                    <Baby size={29} />
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold">
                                        {weekly.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-8 text-[#89838E]">
                                        {weekly.description}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-7 rounded-2xl bg-[#EDF3EF] p-5">
                                <div className="flex items-start gap-3">
                                    <HeartPulse
                                        size={20}
                                        className="mt-1 shrink-0 text-[#769786]"
                                    />

                                    <div>
                                        <h4 className="text-sm font-bold text-[#587764]">
                                            توصیه مراقبتی
                                        </h4>

                                        <p className="mt-2 text-xs leading-7 text-[#667C6D]">
                                            {weekly.advice}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <p className="mt-5 text-[11px] leading-6 text-[#A19AA4]">
                                معلومات رشد جنین عمومی و آموزشی است و جایگزین
                                ارزیابی صحی فردی نمی‌شود.
                            </p>

                        </div>
                    </section>
                )}

                {/* PREGNANCY TIMELINE */}

                {result && (
                    <section className="mt-12">

                        <div className="mb-6">
                            <h2 className="text-xl font-bold">
                                مسیر بارداری شما
                            </h2>

                            <p className="mt-2 text-xs leading-7 text-[#89838E]">
                                مراحل مهم بارداری از آغاز تا زایمان.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-[#EAE5DF] bg-white p-6 sm:p-8">

                            <div className="space-y-5">

                                {[
                                    {
                                        title: "سه‌ماهه اول",
                                        weeks: "هفته ۱ تا ۱۲",
                                        start: 0,
                                        end: 12,
                                    },
                                    {
                                        title: "سه‌ماهه دوم",
                                        weeks: "هفته ۱۳ تا ۲۷",
                                        start: 12,
                                        end: 27,
                                    },
                                    {
                                        title: "سه‌ماهه سوم",
                                        weeks: "هفته ۲۸ تا ۴۰",
                                        start: 27,
                                        end: 40,
                                    },
                                ].map((item, index) => {
                                    const completed =
                                        result.week >= item.end;

                                    const current =
                                        result.week >= item.start &&
                                        result.week < item.end;

                                    return (
                                        <div
                                            key={index}
                                            className="flex items-center gap-4"
                                        >
                                            <div
                                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${completed || current
                                                        ? "bg-[#62527A] text-white"
                                                        : "bg-[#F2EFF3] text-[#AFA0C8]"
                                                    }`}
                                            >
                                                {completed ? (
                                                    <CheckCircle2 size={21} />
                                                ) : (
                                                    <span className="text-sm font-bold">
                                                        {index + 1}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <h3 className="text-sm font-bold">
                                                        {item.title}
                                                    </h3>

                                                    <span className="text-xs text-[#98919B]">
                                                        {item.weeks}
                                                    </span>
                                                </div>

                                                {current && (
                                                    <p className="mt-2 text-xs text-[#62527A]">
                                                        شما اکنون در این مرحله قرار دارید.
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}

                            </div>
                        </div>
                    </section>
                )}

                {/* HEALTH NOTE */}

                <section className="mt-10 rounded-2xl border border-[#EAE5DF] bg-white p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                        <Info
                            size={21}
                            className="mt-1 shrink-0 text-[#9EB7A5]"
                        />

                        <div>
                            <h3 className="text-sm font-bold">
                                معلومات مهم صحی
                            </h3>

                            <p className="mt-2 text-xs leading-7 text-[#89838E]">
                                این محاسبه‌گر براساس تاریخ آخرین قاعدگی و طول
                                دوره معمول شما، سن تقریبی بارداری و تاریخ احتمالی
                                زایمان را محاسبه می‌کند. تاریخ زایمان قطعی نیست
                                و تنها حدود ۵ درصد نوزادان دقیقاً در تاریخ تخمینی
                                زایمان به دنیا می‌آیند. سونوگرافی، به‌ویژه در
                                اوایل بارداری، می‌تواند در تعیین دقیق‌تر سن
                                بارداری کمک کند. برای مراقبت‌های بارداری به
                                داکتر یا قابله مراجعه کنید.
                            </p>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    );
}
