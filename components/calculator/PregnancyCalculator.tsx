
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    CalendarDays,
    Calculator,
    Scale,
    Ruler,
    Info,
    Sparkles,
    RotateCcw,
    MessageCircle,
} from "lucide-react";

import {
    toGregorian,
    toJalaali,
    isValidJalaaliDate,
} from "jalaali-js";

const jalaliMonths = [
    "حمل",
    "ثور",
    "جوزا",
    "سرطان",
    "اسد",
    "سنبله",
    "میزان",
    "عقرب",
    "قوس",
    "جدی",
    "دلو",
    "حوت",
];

function persianNumber(value: number) {
    return new Intl.NumberFormat("fa-AF").format(value);
}

function formatJalaliDate(date: Date) {
    const jalali = toJalaali(
        date.getFullYear(),
        date.getMonth() + 1,
        date.getDate()
    );

    return `${persianNumber(jalali.jd)} ${jalaliMonths[jalali.jm - 1]} ${persianNumber(jalali.jy)}`;
}

function getTodayJalali() {
    const today = new Date();

    return toJalaali(
        today.getFullYear(),
        today.getMonth() + 1,
        today.getDate()
    );
}

function dateToDayNumber(date: Date) {
    return Math.floor(
        Date.UTC(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()
        ) / 86400000
    );
}

function addDays(date: Date, days: number) {
    const result = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    result.setDate(result.getDate() + days);

    return result;
}

function getBMIMessage(bmi: number) {
    if (bmi < 18.5) {
        return {
            title: "وزن پایین‌تر از محدوده معمول",
            description:
                "شاخص توده بدنی شما پایین‌تر از محدوده معمول بزرگسالان است. تغذیه متوازن و دریافت مواد مغذی کافی اهمیت دارد. برای ارزیابی وضعیت تغذیه با متخصص صحی مشورت کنید.",
            color: "border-amber-200 bg-amber-50",
            textColor: "text-amber-800",
        };
    }

    if (bmi < 25) {
        return {
            title: "وزن در محدوده معمول",
            description:
                "شاخص توده بدنی شما در محدوده معمول بزرگسالان قرار دارد. تغذیه متوازن، فعالیت بدنی مناسب و مراقبت‌های منظم صحی را ادامه دهید.",
            color: "border-[#9EB7A5]/50 bg-[#9EB7A5]/15",
            textColor: "text-[#486B53]",
        };
    }

    if (bmi < 30) {
        return {
            title: "وزن بالاتر از محدوده معمول",
            description:
                "شاخص توده بدنی شما بالاتر از محدوده معمول است. این نتیجه به‌تنهایی تشخیص بیماری نیست. برای دریافت راهنمایی مناسب با متخصص صحی مشورت کنید.",
            color: "border-orange-200 bg-orange-50",
            textColor: "text-orange-800",
        };
    }

    return {
        title: "شاخص توده بدنی بالا",
        description:
            "BMI شما در محدوده چاقی قرار می‌گیرد. این شاخص به‌تنهایی وضعیت سلامت را مشخص نمی‌کند و بهتر است برای ارزیابی دقیق‌تر با متخصص صحی مشورت کنید.",
        color: "border-rose-200 bg-rose-50",
        textColor: "text-rose-800",
    };
}

export default function PregnancyCalculator() {
    // تاریخ هجری شمسی
    const [jalaliYear, setJalaliYear] = useState("");
    const [jalaliMonth, setJalaliMonth] = useState("");
    const [jalaliDay, setJalaliDay] = useState("");

    const [cycleLength, setCycleLength] = useState("28");

    const [dueDate, setDueDate] = useState<Date | null>(null);

    const [gestationalAge, setGestationalAge] = useState<{
        weeks: number;
        days: number;
    } | null>(null);

    const [dateError, setDateError] = useState("");

    // BMI
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [bmi, setBmi] = useState<number | null>(null);
    const [bmiError, setBmiError] = useState("");

    // محاسبه تاریخ احتمالی ولادت
    const calculateDueDate = () => {
        setDateError("");
        setDueDate(null);
        setGestationalAge(null);

        const year = Number(jalaliYear);
        const month = Number(jalaliMonth);
        const day = Number(jalaliDay);
        const cycle = Number(cycleLength);

        if (!jalaliYear || !jalaliMonth || !jalaliDay) {
            setDateError(
                "لطفاً روز، ماه و سال آخرین عادت ماهوار را وارد کنید."
            );
            return;
        }

        if (
            !Number.isInteger(year) ||
            !Number.isInteger(month) ||
            !Number.isInteger(day) ||
            !isValidJalaaliDate(year, month, day)
        ) {
            setDateError("تاریخ شمسی واردشده معتبر نیست.");
            return;
        }

        if (!Number.isInteger(cycle) || cycle < 21 || cycle > 35) {
            setDateError("طول دوره باید بین ۲۱ تا ۳۵ روز باشد.");
            return;
        }

        const gregorian = toGregorian(year, month, day);

        const periodDate = new Date(
            gregorian.gy,
            gregorian.gm - 1,
            gregorian.gd
        );

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (periodDate > today) {
            setDateError(
                "تاریخ آخرین عادت ماهوار نمی‌تواند در آینده باشد."
            );
            return;
        }

        const pregnancyDays = 280 + cycle - 28;
        const estimatedDate = addDays(periodDate, pregnancyDays);

        const elapsedDays =
            dateToDayNumber(today) - dateToDayNumber(periodDate);

        const weeks = Math.floor(elapsedDays / 7);
        const days = elapsedDays % 7;

        setDueDate(estimatedDate);
        setGestationalAge({ weeks, days });
    };

    // محاسبه شاخص BMI
    const calculateBMI = () => {
        setBmiError("");
        setBmi(null);

        const heightValue = Number(height);
        const weightValue = Number(weight);

        if (
            !height ||
            !weight ||
            !Number.isFinite(heightValue) ||
            !Number.isFinite(weightValue) ||
            heightValue <= 0 ||
            weightValue <= 0
        ) {
            setBmiError("لطفاً قد و وزن معتبر خود را وارد کنید.");
            return;
        }

        if (heightValue < 100 || heightValue > 250) {
            setBmiError("قد باید بین ۱۰۰ تا ۲۵۰ سانتی‌متر باشد.");
            return;
        }

        if (weightValue < 20 || weightValue > 300) {
            setBmiError("وزن باید بین ۲۰ تا ۳۰۰ کیلوگرام باشد.");
            return;
        }

        const heightInMeters = heightValue / 100;
        const result =
            weightValue / (heightInMeters * heightInMeters);

        setBmi(Number(result.toFixed(1)));
    };

    // متن آماده برای ارسال به دستیار هوش مصنوعی
    const getAssistantMessage = () => {
        if (bmi === null) return "";

        if (bmi < 18.5) {
            return `سلام. من شاخص توده بدنی خود را در اپلیکیشن مادر محاسبه کردم. نتیجه BMI من ${bmi} است و در محدوده وزن پایین‌تر از حد معمول قرار دارم. قد من ${height} سانتی‌متر و وزن من ${weight} کیلوگرام است. لطفاً به زبان ساده درباره تغذیه متوازن، مواد مغذی مورد نیاز و مراقبت‌های صحی مرتبط با وزن پایین برایم معلومات بده. همچنان بگو در چه شرایطی باید به متخصص صحی مراجعه کنم. لطفاً تشخیص یا رژیم درمانی تجویز نکن.`;
        }

        if (bmi >= 25 && bmi < 30) {
            return `سلام. من شاخص توده بدنی خود را در اپلیکیشن مادر محاسبه کردم. نتیجه BMI من ${bmi} است و بالاتر از محدوده معمول قرار دارد. قد من ${height} سانتی‌متر و وزن من ${weight} کیلوگرام است. لطفاً درباره تغذیه متوازن، عادت‌های سالم و مراقبت‌های صحی مناسب برایم معلومات بده. لطفاً تشخیص یا رژیم درمانی تجویز نکن.`;
        }

        if (bmi >= 30) {
            return `سلام. من شاخص توده بدنی خود را در اپلیکیشن مادر محاسبه کردم. نتیجه BMI من ${bmi} است و در محدوده چاقی قرار دارد. قد من ${height} سانتی‌متر و وزن من ${weight} کیلوگرام است. لطفاً درباره اهمیت ارزیابی صحی، تغذیه متوازن و عادت‌های سالم برایم معلومات بده. لطفاً تشخیص یا رژیم درمانی تجویز نکن.`;
        }

        return "";
    };

    // پاک‌کردن معلومات
    const resetAll = () => {
        setJalaliYear("");
        setJalaliMonth("");
        setJalaliDay("");
        setCycleLength("28");

        setDueDate(null);
        setGestationalAge(null);
        setDateError("");

        setHeight("");
        setWeight("");
        setBmi(null);
        setBmiError("");
    };

    const todayJalali = getTodayJalali();

    return (
        <section className="min-h-screen bg-[#FBF9F6] px-5 py-14 sm:px-8 lg:px-14 lg:py-20">
            <div className="mx-auto max-w-[1100px]" dir="rtl">

                {/* Header */}
                <div className="mx-auto mb-12 max-w-[700px] text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white px-4 py-2">
                        <Calculator
                            size={17}
                            className="text-[#62527A]"
                        />
                        <span className="text-sm font-bold text-[#62527A]">
                            ابزارهای کاربردی مادر
                        </span>
                    </div>

                    <h1 className="text-3xl font-extrabold leading-[1.7] text-[#302B36] sm:text-4xl lg:text-5xl">
                        محاسبه‌گر سلامت مادر
                    </h1>

                    <p className="mt-4 text-sm leading-8 text-[#302B36]/65 sm:text-base">
                        تاریخ احتمالی ولادت و شاخص توده بدنی خود را
                        محاسبه کنید و معلومات ابتدایی درباره سلامت
                        مادر و کودک به دست آورید.
                    </p>
                </div>

                {/* دو کارت هم‌اندازه */}
                <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-2">

                    {/* کارت تاریخ ولادت */}
                    <div className="flex h-full flex-col rounded-3xl border border-[#62527A]/10 bg-white p-6 shadow-[0_8px_35px_rgba(48,43,54,0.04)] sm:p-8">

                        <div className="mb-7 flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#62527A]/10">
                                <CalendarDays
                                    size={27}
                                    className="text-[#62527A]"
                                />
                            </div>

                            <div>
                                <h2 className="text-xl font-extrabold text-[#302B36]">
                                    تاریخ احتمالی ولادت
                                </h2>
                                <p className="mt-1 text-xs text-[#302B36]/50">
                                    محاسبه بر اساس تقویم هجری شمسی
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-1 flex-col space-y-5">
                            <div>
                                <label className="mb-3 block text-sm font-bold text-[#302B36]">
                                    اولین روز آخرین عادت ماهوار
                                </label>

                                <div className="grid grid-cols-3 gap-3">
                                    <div>
                                        <label className="mb-2 block text-xs text-[#302B36]/55">
                                            روز
                                        </label>
                                        <input
                                            type="number"
                                            min="1"
                                            max="31"
                                            placeholder="روز"
                                            value={jalaliDay}
                                            onChange={(e) =>
                                                setJalaliDay(e.target.value)
                                            }
                                            className="w-full rounded-xl border border-[#62527A]/15 bg-[#FBF9F6] px-3 py-3.5 text-center text-sm text-[#302B36] outline-none focus:border-[#62527A]"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-xs text-[#302B36]/55">
                                            ماه
                                        </label>
                                        <select
                                            value={jalaliMonth}
                                            onChange={(e) =>
                                                setJalaliMonth(e.target.value)
                                            }
                                            className="w-full rounded-xl border border-[#62527A]/15 bg-[#FBF9F6] px-2 py-3.5 text-sm text-[#302B36] outline-none focus:border-[#62527A]"
                                        >
                                            <option value="">ماه</option>
                                            {jalaliMonths.map((month, index) => (
                                                <option
                                                    key={month}
                                                    value={index + 1}
                                                >
                                                    {month}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-xs text-[#302B36]/55">
                                            سال
                                        </label>
                                        <input
                                            type="number"
                                            min="1300"
                                            max="1500"
                                            placeholder="سال"
                                            value={jalaliYear}
                                            onChange={(e) =>
                                                setJalaliYear(e.target.value)
                                            }
                                            className="w-full rounded-xl border border-[#62527A]/15 bg-[#FBF9F6] px-3 py-3.5 text-center text-sm text-[#302B36] outline-none focus:border-[#62527A]"
                                        />
                                    </div>
                                </div>

                                <p className="mt-2 text-xs text-[#302B36]/45">
                                    امروز: {persianNumber(todayJalali.jd)}{" "}
                                    {jalaliMonths[todayJalali.jm - 1]}{" "}
                                    {persianNumber(todayJalali.jy)}
                                </p>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-[#302B36]">
                                    طول دوره عادت ماهوار (روز)
                                </label>

                                <input
                                    type="number"
                                    min="21"
                                    max="35"
                                    value={cycleLength}
                                    onChange={(e) =>
                                        setCycleLength(e.target.value)
                                    }
                                    className="w-full rounded-xl border border-[#62527A]/15 bg-[#FBF9F6] px-4 py-3.5 text-sm text-[#302B36] outline-none focus:border-[#62527A]"
                                />

                                <p className="mt-2 text-xs leading-6 text-[#302B36]/45">
                                    اگر دوره شما منظم و ۲۸ روزه است،
                                    مقدار پیش‌فرض را تغییر ندهید.
                                </p>
                            </div>

                            {dateError && (
                                <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
                                    {dateError}
                                </p>
                            )}

                            <button
                                type="button"
                                onClick={calculateDueDate}
                                className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#514265]"
                            >
                                <Calculator size={18} />
                                محاسبه تاریخ ولادت
                            </button>

                            {dueDate && gestationalAge && (
                                <div className="rounded-2xl border border-[#AFA0C8]/40 bg-[#AFA0C8]/10 p-5">
                                    <div className="flex items-center gap-2 text-sm font-bold text-[#62527A]">
                                        <Sparkles size={18} />
                                        تاریخ احتمالی ولادت شما
                                    </div>

                                    <p className="mt-4 text-2xl font-extrabold text-[#302B36]">
                                        {formatJalaliDate(dueDate)}
                                    </p>

                                    <div className="mt-5 rounded-xl bg-white/70 p-4">
                                        <p className="text-xs font-semibold text-[#62527A]">
                                            سن محاسبه‌شده بارداری
                                        </p>

                                        <p className="mt-2 text-lg font-extrabold text-[#302B36]">
                                            {persianNumber(gestationalAge.weeks)}{" "}
                                            هفته و{" "}
                                            {persianNumber(gestationalAge.days)}{" "}
                                            روز
                                        </p>
                                    </div>

                                    <p className="mt-4 text-xs leading-7 text-[#302B36]/60">
                                        این تاریخ تخمینی است. دقت آن به
                                        منظم بودن دوره و صحت تاریخ آخرین
                                        عادت ماهوار وابسته است. سونوگرافی
                                        سه‌ماهه اول می‌تواند برای تعیین سن
                                        بارداری دقیق‌تر کمک کند.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* کارت BMI */}
                    <div className="flex h-full flex-col rounded-3xl border border-[#62527A]/10 bg-white p-6 shadow-[0_8px_35px_rgba(48,43,54,0.04)] sm:p-8">

                        <div className="mb-7 flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9EB7A5]/20">
                                <Scale
                                    size={27}
                                    className="text-[#668873]"
                                />
                            </div>

                            <div>
                                <h2 className="text-xl font-extrabold text-[#302B36]">
                                    محاسبه شاخص BMI
                                </h2>
                                <p className="mt-1 text-xs text-[#302B36]/50">
                                    بررسی شاخص توده بدنی
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-1 flex-col space-y-5">
                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#302B36]">
                                    <Ruler
                                        size={17}
                                        className="text-[#62527A]"
                                    />
                                    قد (سانتی‌متر)
                                </label>

                                <input
                                    type="number"
                                    min="100"
                                    max="250"
                                    step="0.1"
                                    value={height}
                                    onChange={(e) =>
                                        setHeight(e.target.value)
                                    }
                                    placeholder="مثلاً ۱۶۵"
                                    className="w-full rounded-xl border border-[#62527A]/15 bg-[#FBF9F6] px-4 py-3.5 text-sm text-[#302B36] outline-none focus:border-[#62527A]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#302B36]">
                                    <Scale
                                        size={17}
                                        className="text-[#62527A]"
                                    />
                                    وزن پیش از بارداری (کیلوگرام)
                                </label>

                                <input
                                    type="number"
                                    min="20"
                                    max="300"
                                    step="0.1"
                                    value={weight}
                                    onChange={(e) =>
                                        setWeight(e.target.value)
                                    }
                                    placeholder="مثلاً ۶۰"
                                    className="w-full rounded-xl border border-[#62527A]/15 bg-[#FBF9F6] px-4 py-3.5 text-sm text-[#302B36] outline-none focus:border-[#62527A]"
                                />

                                <p className="mt-2 text-xs leading-6 text-[#302B36]/45">
                                    برای ارزیابی BMI در بارداری،
                                    وزن پیش از بارداری مناسب‌تر است.
                                </p>
                            </div>

                            {bmiError && (
                                <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
                                    {bmiError}
                                </p>
                            )}

                            <button
                                type="button"
                                onClick={calculateBMI}
                                className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#514265]"
                            >
                                <Calculator size={18} />
                                محاسبه BMI
                            </button>

                            {bmi !== null && (
                                <div
                                    className={`rounded-2xl border p-5 ${getBMIMessage(bmi).color}`}
                                >
                                    <p
                                        className={`text-sm font-bold ${getBMIMessage(bmi).textColor}`}
                                    >
                                        {getBMIMessage(bmi).title}
                                    </p>

                                    <p className="mt-3 text-3xl font-extrabold text-[#302B36]">
                                        {persianNumber(bmi)}
                                    </p>

                                    <p className="mt-3 text-xs leading-7 text-[#302B36]/70">
                                        {getBMIMessage(bmi).description}
                                    </p>

                                    {/* اتصال به دستیار هوش مصنوعی */}
                                    {(bmi < 18.5 || bmi >= 25) && (
                                        <div className="mt-5 border-t border-[#62527A]/10 pt-5">
                                            <div className="flex items-start gap-3">
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#62527A]/10">
                                                    <MessageCircle
                                                        size={21}
                                                        className="text-[#62527A]"
                                                    />
                                                </div>

                                                <div>
                                                    <h3 className="text-sm font-bold text-[#302B36]">
                                                        راهنمایی بیشتر از دستیار مادر
                                                    </h3>

                                                    <p className="mt-1 text-xs leading-6 text-[#302B36]/60">
                                                        درباره نتیجه BMI خود
                                                        با دستیار هوش مصنوعی
                                                        صحبت کنید و معلومات
                                                        عمومی درباره تغذیه و
                                                        مراقبت‌های صحی بگیرید.
                                                    </p>
                                                </div>
                                            </div>

                                            <Link
                                                href={{
                                                    pathname: "/ai-assistant",
                                                    query: {
                                                        message: getAssistantMessage(),
                                                        source: "bmi-calculator",
                                                    },
                                                }}
                                                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#514265]"
                                            >
                                                <Sparkles size={18} />
                                                صحبت با دستیار هوش مصنوعی
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* یادآوری صحی */}
                <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#AFA0C8]/25 bg-white p-5">
                    <Info
                        size={21}
                        className="mt-1 shrink-0 text-[#62527A]"
                    />

                    <div>
                        <h3 className="text-sm font-bold text-[#302B36]">
                            یادآوری مهم صحی
                        </h3>

                        <p className="mt-2 text-xs leading-7 text-[#302B36]/60 sm:text-sm">
                            این محاسبه‌گر برای آگاهی ابتدایی است و جایگزین
                            معاینه یا مشوره متخصص صحی نمی‌شود. BMI در دوران
                            بارداری باید با درنظرگرفتن وزن پیش از بارداری
                            تفسیر شود. تاریخ احتمالی ولادت نیز ممکن است با
                            ارزیابی‌های طبی تغییر کند.
                        </p>
                    </div>
                </div>

                {/* پاک‌کردن معلومات */}
                <div className="mt-7 flex justify-center">
                    <button
                        type="button"
                        onClick={resetAll}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#62527A]/20 px-5 py-3 text-sm font-semibold text-[#62527A] transition hover:bg-[#62527A]/5"
                    >
                        <RotateCcw size={17} />
                        پاک‌کردن معلومات
                    </button>
                </div>
            </div>
        </section>
    );
}
