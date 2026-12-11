
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Activity,
    ArrowLeft,
    ArrowRight,
    Baby,
    CheckCircle2,
    HeartPulse,
    Info,
    RotateCcw,
    Scale,
    ShieldCheck,
    Sparkles,
    UserRound,
    Weight,
} from "lucide-react";

type BmiResult = {
    value: number;
    category: string;
    description: string;
    advice: string;
    color: string;
    bg: string;
};

function getBmiResult(bmi: number): BmiResult {
    if (bmi < 18.5) {
        return {
            value: bmi,
            category: "کم‌وزنی",
            description:
                "شاخص توده بدنی شما پایین‌تر از محدوده معمول بزرگ‌سالان است.",
            advice:
                "به تغذیه متوازن و دریافت مواد غذایی کافی توجه کنید. برای بررسی علت کم‌وزنی و دریافت راهنمایی مناسب با داکتر یا متخصص تغذیه مشوره نمایید.",
            color: "#8A7049",
            bg: "#F8F1E6",
        };
    }

    if (bmi < 25) {
        return {
            value: bmi,
            category: "محدوده معمول",
            description:
                "شاخص توده بدنی شما در محدوده معمول بزرگ‌سالان قرار دارد.",
            advice:
                "به تغذیه متوازن، فعالیت بدنی منظم، خواب کافی و مراقبت از سلامت عمومی خود ادامه دهید.",
            color: "#64836D",
            bg: "#EDF4EE",
        };
    }

    if (bmi < 30) {
        return {
            value: bmi,
            category: "اضافه‌وزن",
            description:
                "شاخص توده بدنی شما بالاتر از محدوده معمول بزرگ‌سالان است.",
            advice:
                "به عادت‌های غذایی سالم و فعالیت بدنی متناسب توجه کنید. برای ارزیابی دقیق‌تر وضعیت صحی، با داکتر مشوره نمایید.",
            color: "#B07C45",
            bg: "#F8F0E7",
        };
    }

    return {
        value: bmi,
        category: "چاقی",
        description:
            "شاخص توده بدنی شما در محدوده چاقی بزرگ‌سالان قرار دارد.",
        advice:
            "برای بررسی وضعیت صحی و عوامل احتمالی مرتبط با وزن، با داکتر مشوره کنید. تغییرات غذایی و فعالیت بدنی باید متناسب با شرایط صحی شما باشد.",
        color: "#A65F68",
        bg: "#F8ECEE",
    };
}

export default function BmiPage() {
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
    const [isPregnant, setIsPregnant] = useState("no");
    const [age, setAge] = useState("");
    const [result, setResult] = useState<BmiResult | null>(null);
    const [error, setError] = useState("");

    const calculateBmi = () => {
        setError("");
        setResult(null);

        const w = Number(weight);
        const h = Number(height);
        const a = Number(age);

        if (!age || !Number.isFinite(a) || a < 2 || a > 120) {
            setError("لطفاً سن خود را به شکل درست وارد کنید.");
            return;
        }

        if (!weight || !Number.isFinite(w) || w <= 0 || w > 500) {
            setError("لطفاً وزن معتبر خود را به کیلوگرام وارد کنید.");
            return;
        }

        if (!height || !Number.isFinite(h) || h < 50 || h > 250) {
            setError("لطفاً قد معتبر خود را به سانتی‌متر وارد کنید.");
            return;
        }

        if (a < 20) {
            setError(
                "این محاسبه‌گر برای بزرگ‌سالان ۲۰ سال به بالا طراحی شده است. ارزیابی BMI کودکان و نوجوانان به نمودارهای مخصوص سن و جنس نیاز دارد."
            );
            return;
        }

        if (isPregnant === "yes") {
            setError(
                "در دوران بارداری، BMI فعلی به‌تنهایی برای ارزیابی وضعیت وزن مناسب نیست. بهتر است BMI پیش از بارداری و روند افزایش وزن با داکتر یا قابله بررسی شود."
            );
            return;
        }

        const heightInMeters = h / 100;
        const bmi = w / (heightInMeters * heightInMeters);

        setResult(getBmiResult(Math.round(bmi * 10) / 10));
    };

    const resetCalculator = () => {
        setWeight("");
        setHeight("");
        setAge("");
        setIsPregnant("no");
        setResult(null);
        setError("");
    };

    const scalePosition = result
        ? Math.min(100, Math.max(0, ((result.value - 10) / 30) * 100))
        : 0;

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] pb-20 text-[#302B36]"
        >
            {/* Header */}
            <section className="relative overflow-hidden px-5 pb-12 pt-10 sm:px-8">
                <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full bg-[#AFA0C8]/20 blur-3xl" />
                <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

                <div className="relative mx-auto max-w-6xl">
                    <div className="mb-8 flex items-center gap-2 text-xs text-[#918998]">
                        <Link href="/" className="transition hover:text-[#62527A]">
                            خانه
                        </Link>
                        <ArrowLeft size={13} />
                        <Link
                            href="/calculator"
                            className="transition hover:text-[#62527A]"
                        >
                            محاسبه‌گر
                        </Link>
                        <ArrowLeft size={13} />
                        <span className="font-semibold text-[#62527A]">BMI</span>
                    </div>

                    <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                        <div>
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white/70 px-4 py-2 text-xs font-medium text-[#62527A]">
                                <Sparkles size={15} />
                                ابزار ارزیابی شاخص توده بدنی
                            </div>

                            <h1 className="max-w-xl text-3xl font-bold leading-[1.7] sm:text-4xl lg:text-5xl">
                                شاخص توده بدنی
                                <span className="block text-[#62527A]">(BMI)</span>
                            </h1>

                            <p className="mt-5 max-w-xl text-sm leading-8 text-[#827A88] sm:text-base">
                                با وارد کردن قد و وزن خود، شاخص توده بدنی‌تان را محاسبه
                                کنید و با محدوده‌های معمول وزن در بزرگ‌سالان آشنا شوید.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-5 text-xs text-[#827A88]">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 size={17} className="text-[#78977F]" />
                                    محاسبه فوری
                                </div>
                                <div className="flex items-center gap-2">
                                    <ShieldCheck size={17} className="text-[#78977F]" />
                                    راهنمای آموزشی
                                </div>
                                <div className="flex items-center gap-2">
                                    <Scale size={17} className="text-[#78977F]" />
                                    واحدهای ساده
                                </div>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-sm">
                            <div className="absolute inset-4 rounded-full bg-[#AFA0C8]/20 blur-3xl" />
                            <div className="relative rounded-[2rem] border border-white bg-white/85 p-7 shadow-[0_20px_60px_rgba(72,57,91,0.08)]">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-bold">ارزیابی وزن</p>
                                        <p className="mt-1 text-xs text-[#958C9C]">
                                            شناخت بهتر وضعیت بدن
                                        </p>
                                    </div>
                                    <div className="rounded-2xl bg-[#F0ECF5] p-3.5 text-[#62527A]">
                                        <Weight size={27} />
                                    </div>
                                </div>

                                <div className="my-8 flex justify-center">
                                    <div className="flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-[#F0ECF5] bg-[#FBF9F6]">
                                        <div className="text-center">
                                            <Activity
                                                size={30}
                                                className="mx-auto text-[#62527A]"
                                            />
                                            <p className="mt-2 text-2xl font-bold text-[#62527A]">
                                                BMI
                                            </p>
                                            <p className="mt-1 text-[10px] text-[#958C9C]">
                                                شاخص توده بدنی
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between rounded-xl bg-[#F7F4F9] px-4 py-3">
                                        <span className="text-xs text-[#81788A]">قد</span>
                                        <span className="text-xs font-semibold">سانتی‌متر</span>
                                    </div>
                                    <div className="flex items-center justify-between rounded-xl bg-[#F0F4F0] px-4 py-3">
                                        <span className="text-xs text-[#81788A]">وزن</span>
                                        <span className="text-xs font-semibold">کیلوگرام</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Calculator */}
            <section className="mx-auto grid max-w-6xl gap-7 px-5 sm:px-8 lg:grid-cols-[1fr_0.8fr]">
                <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-5 shadow-[0_12px_40px_rgba(72,57,91,0.05)] sm:p-8">
                    <div className="mb-7 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold">محاسبه BMI شما</h2>
                            <p className="mt-2 text-xs leading-6 text-[#918998]">
                                معلومات زیر را وارد کنید.
                            </p>
                        </div>
                        <div className="rounded-2xl bg-[#F0ECF5] p-3 text-[#62527A]">
                            <Scale size={23} />
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Age */}
                        <div>
                            <label
                                htmlFor="age"
                                className="mb-2.5 block text-sm font-semibold"
                            >
                                سن شما
                            </label>
                            <div className="relative">
                                <UserRound
                                    size={18}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A49AAE]"
                                />
                                <input
                                    id="age"
                                    type="number"
                                    min="2"
                                    max="120"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    placeholder="مثلاً ۲۵"
                                    className="h-14 w-full rounded-2xl border border-[#EAE5EE] bg-[#FBFAFC] pr-12 pl-16 text-sm outline-none transition focus:border-[#AFA0C8] focus:ring-4 focus:ring-[#AFA0C8]/15"
                                />
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-[#9A929E]">
                                    سال
                                </span>
                            </div>
                        </div>

                        {/* Weight */}
                        <div>
                            <label
                                htmlFor="weight"
                                className="mb-2.5 block text-sm font-semibold"
                            >
                                وزن شما
                            </label>
                            <div className="relative">
                                <Weight
                                    size={18}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A49AAE]"
                                />
                                <input
                                    id="weight"
                                    type="number"
                                    min="1"
                                    max="500"
                                    step="0.1"
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                    placeholder="مثلاً ۶۵"
                                    className="h-14 w-full rounded-2xl border border-[#EAE5EE] bg-[#FBFAFC] pr-12 pl-20 text-sm outline-none transition focus:border-[#AFA0C8] focus:ring-4 focus:ring-[#AFA0C8]/15"
                                />
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-[#9A929E]">
                                    کیلوگرام
                                </span>
                            </div>
                        </div>

                        {/* Height */}
                        <div>
                            <label
                                htmlFor="height"
                                className="mb-2.5 block text-sm font-semibold"
                            >
                                قد شما
                            </label>
                            <div className="relative">
                                <Activity
                                    size={18}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A49AAE]"
                                />
                                <input
                                    id="height"
                                    type="number"
                                    min="50"
                                    max="250"
                                    step="0.1"
                                    value={height}
                                    onChange={(e) => setHeight(e.target.value)}
                                    placeholder="مثلاً ۱۶۵"
                                    className="h-14 w-full rounded-2xl border border-[#EAE5EE] bg-[#FBFAFC] pr-12 pl-20 text-sm outline-none transition focus:border-[#AFA0C8] focus:ring-4 focus:ring-[#AFA0C8]/15"
                                />
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-[#9A929E]">
                                    سانتی‌متر
                                </span>
                            </div>
                        </div>

                        {/* Pregnancy */}
                        <div className="rounded-2xl border border-[#EAE5EE] bg-[#FBFAFC] p-4">
                            <div className="mb-3 flex items-center gap-2">
                                <Baby size={19} className="text-[#62527A]" />
                                <p className="text-sm font-semibold">
                                    آیا در حال حاضر باردار هستید؟
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsPregnant("no");
                                        setError("");
                                        setResult(null);
                                    }}
                                    className={`rounded-xl border py-3 text-sm font-semibold transition ${isPregnant === "no"
                                            ? "border-[#62527A] bg-[#F0ECF5] text-[#62527A]"
                                            : "border-[#EAE5EE] bg-white text-[#81788A]"
                                        }`}
                                >
                                    نخیر
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsPregnant("yes");
                                        setError("");
                                        setResult(null);
                                    }}
                                    className={`rounded-xl border py-3 text-sm font-semibold transition ${isPregnant === "yes"
                                            ? "border-[#62527A] bg-[#F0ECF5] text-[#62527A]"
                                            : "border-[#EAE5EE] bg-white text-[#81788A]"
                                        }`}
                                >
                                    بلی
                                </button>
                            </div>

                            {isPregnant === "yes" && (
                                <p className="mt-3 text-xs leading-7 text-[#8A7049]">
                                    BMI فعلی در دوران بارداری برای تعیین وضعیت وزن مناسب نیست.
                                    از BMI پیش از بارداری و روند افزایش وزن با کمک داکتر یا
                                    قابله استفاده کنید.
                                </p>
                            )}
                        </div>

                        {error && (
                            <div
                                role="alert"
                                className="flex items-start gap-3 rounded-2xl border border-[#EBCFD2] bg-[#FBF0F1] p-4 text-xs leading-7 text-[#A65F68]"
                            >
                                <Info size={19} className="mt-1 shrink-0" />
                                <p>{error}</p>
                            </div>
                        )}

                        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                            <button
                                type="button"
                                onClick={calculateBmi}
                                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#62527A] px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-[#62527A]/15 transition hover:bg-[#514265] active:scale-[0.99]"
                            >
                                <Activity size={18} />
                                محاسبه شاخص توده بدنی
                            </button>

                            <button
                                type="button"
                                onClick={resetCalculator}
                                className="flex items-center justify-center gap-2 rounded-2xl border border-[#EAE5EE] bg-white px-5 py-4 text-sm font-semibold text-[#81788A] transition hover:bg-[#F7F4F9]"
                            >
                                <RotateCcw size={17} />
                                پاک کردن
                            </button>
                        </div>
                    </div>
                </div>

                {/* Information */}
                <div className="space-y-5">
                    <div className="rounded-[2rem] bg-[#62527A] p-6 text-white sm:p-7">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-white/15 p-3">
                                <HeartPulse size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold">BMI چیست؟</h3>
                                <p className="mt-1 text-xs text-[#E4DDEA]">
                                    شاخص توده بدنی
                                </p>
                            </div>
                        </div>

                        <p className="mt-5 text-sm leading-8 text-[#F0EAF4]">
                            BMI یا شاخص توده بدنی، عددی است که با استفاده از قد و وزن
                            محاسبه می‌شود و برای ارزیابی ابتدایی وضعیت وزن در بزرگ‌سالان
                            کاربرد دارد.
                        </p>

                        <div className="mt-5 rounded-2xl bg-white/10 p-4">
                            <p className="mb-2 text-xs text-[#E6DDEC]">
                                فورمول محاسبه
                            </p>
                            <p dir="ltr" className="text-center text-lg font-bold">
                                BMI = Weight (kg) ÷ Height² (m)
                            </p>
                        </div>
                    </div>

                    <div className="rounded-[2rem] border border-[#ECE6F0] bg-white p-6">
                        <h3 className="font-bold">محدوده‌های BMI در بزرگ‌سالان</h3>
                        <p className="mt-2 text-xs leading-6 text-[#918998]">
                            طبقه‌بندی معمول برای افراد ۲۰ سال به بالا
                        </p>

                        <div className="mt-5 space-y-3">
                            {[
                                {
                                    label: "کم‌وزنی",
                                    value: "کمتر از ۱۸.۵",
                                    color: "#C5A77A",
                                    bg: "#F8F1E6",
                                },
                                {
                                    label: "محدوده معمول",
                                    value: "۱۸.۵ تا ۲۴.۹",
                                    color: "#78977F",
                                    bg: "#EDF4EE",
                                },
                                {
                                    label: "اضافه‌وزن",
                                    value: "۲۵ تا ۲۹.۹",
                                    color: "#C18B50",
                                    bg: "#F8F0E7",
                                },
                                {
                                    label: "چاقی",
                                    value: "۳۰ و بالاتر",
                                    color: "#B56C74",
                                    bg: "#F8ECEE",
                                },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="flex items-center justify-between rounded-xl px-4 py-3"
                                    style={{ backgroundColor: item.bg }}
                                >
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="h-2.5 w-2.5 rounded-full"
                                            style={{ backgroundColor: item.color }}
                                        />
                                        <span className="text-xs font-semibold">
                                            {item.label}
                                        </span>
                                    </div>
                                    <span className="text-xs text-[#81788A]">
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#E7EDE7] bg-[#F0F4F0] p-5">
                        <div className="flex items-start gap-3">
                            <ShieldCheck
                                size={20}
                                className="mt-1 shrink-0 text-[#728F7C]"
                            />
                            <div>
                                <h3 className="text-sm font-bold text-[#526F5B]">
                                    نکته مهم صحی
                                </h3>
                                <p className="mt-2 text-xs leading-7 text-[#728477]">
                                    BMI به‌تنهایی وضعیت کامل صحت شما را نشان نمی‌دهد و تفاوت
                                    میان عضله و چربی بدن را مشخص نمی‌کند. برای ارزیابی دقیق‌تر،
                                    شرایط فردی و مشوره داکتر اهمیت دارد.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Result */}
            {result && (
                <section
                    aria-live="polite"
                    className="mx-auto mt-10 max-w-6xl px-5 sm:px-8"
                >
                    <div className="overflow-hidden rounded-[2rem] border border-[#ECE6F0] bg-white shadow-[0_15px_45px_rgba(72,57,91,0.07)]">
                        <div className="border-b border-[#F0ECF2] p-6 sm:p-8">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#728F7C]">
                                        <CheckCircle2 size={17} />
                                        محاسبه انجام شد
                                    </div>
                                    <h2 className="text-2xl font-bold">
                                        نتیجه محاسبه شما
                                    </h2>
                                    <p className="mt-2 text-xs text-[#918998]">
                                        این نتیجه برای بزرگ‌سالان غیرباردار قابل استفاده است.
                                    </p>
                                </div>
                                <div
                                    className="rounded-2xl px-5 py-3 text-center"
                                    style={{ backgroundColor: result.bg }}
                                >
                                    <p
                                        className="text-3xl font-bold"
                                        style={{ color: result.color }}
                                    >
                                        {result.value.toFixed(1)}
                                    </p>
                                    <p
                                        className="mt-1 text-xs font-semibold"
                                        style={{ color: result.color }}
                                    >
                                        BMI شما
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
                            <div>
                                <p className="text-xs text-[#918998]">وضعیت شاخص توده بدنی</p>
                                <div className="mt-3 flex items-center gap-3">
                                    <div
                                        className="rounded-2xl p-3"
                                        style={{ backgroundColor: result.bg, color: result.color }}
                                    >
                                        <Activity size={25} />
                                    </div>
                                    <h3
                                        className="text-2xl font-bold"
                                        style={{ color: result.color }}
                                    >
                                        {result.category}
                                    </h3>
                                </div>

                                <p className="mt-4 text-sm leading-8 text-[#81788A]">
                                    {result.description}
                                </p>

                                <div className="mt-6 rounded-2xl p-5" style={{ backgroundColor: result.bg }}>
                                    <p className="text-sm font-bold" style={{ color: result.color }}>
                                        پیشنهاد آموزشی
                                    </p>
                                    <p className="mt-2 text-xs leading-8 text-[#756D78]">
                                        {result.advice}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold">موقعیت شما در محدوده BMI</h3>
                                <p className="mt-2 text-xs leading-6 text-[#918998]">
                                    این نوار یک نمایش تقریبی از عدد BMI است.
                                </p>

                                <div className="mt-12 px-1">
                                    <div
                                        dir="ltr"
                                        className="relative flex h-3 overflow-visible rounded-full"
                                        style={{
                                            background:
                                                "linear-gradient(to right, #C5A77A 0%, #C5A77A 28.33%, #78977F 28.33%, #78977F 50%, #C18B50 50%, #C18B50 66.67%, #B56C74 66.67%, #B56C74 100%)",
                                        }}
                                    >
                                        <div
                                            className="absolute -top-10 flex -translate-x-1/2 flex-col items-center"
                                            style={{ left: `${scalePosition}%` }}
                                        >
                                            <span className="rounded-lg bg-[#302B36] px-2.5 py-1.5 text-xs font-bold text-white">
                                                {result.value}
                                            </span>
                                            <span className="h-3 w-0.5 bg-[#302B36]" />
                                        </div>
                                    </div>

                                    <div dir="ltr" className="mt-4 flex justify-between text-[10px] text-[#9A929E]">
                                        <span>10</span>
                                        <span>18.5</span>
                                        <span>25</span>
                                        <span>30</span>
                                        <span>40+</span>
                                    </div>

                                    <div className="mt-7 space-y-3">
                                        {[
                                            ["کم‌وزنی", "#C5A77A"],
                                            ["محدوده معمول", "#78977F"],
                                            ["اضافه‌وزن", "#C18B50"],
                                            ["چاقی", "#B56C74"],
                                        ].map(([label, color]) => (
                                            <div key={label} className="flex items-center gap-2">
                                                <span
                                                    className="h-2.5 w-2.5 rounded-full"
                                                    style={{ backgroundColor: color }}
                                                />
                                                <span className="text-xs text-[#81788A]">{label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-8 rounded-2xl bg-[#F7F4F9] p-4">
                                    <p className="text-xs leading-7 text-[#81788A]">
                                        این دسته‌بندی تشخیص طبی نیست. برای بررسی فشار خون،
                                        قند خون، وضعیت تغذیه و سایر عوامل صحی، ارزیابی توسط
                                        داکتر لازم است.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F0ECF2] bg-[#FBFAFC] px-6 py-5 sm:px-8">
                            <p className="text-xs text-[#918998]">
                                نتیجه محاسبه فقط در همین صفحه نمایش داده می‌شود.
                            </p>
                            <button
                                onClick={resetCalculator}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#514265]"
                            >
                                محاسبه دوباره
                                <RotateCcw size={15} />
                            </button>
                        </div>
                    </div>
                </section>
            )}

            {/* Footer note */}
            <section className="mx-auto mt-12 max-w-6xl px-5 sm:px-8">
                <div className="flex flex-col gap-4 rounded-2xl border border-[#ECE6F0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                        <Info size={20} className="mt-1 shrink-0 text-[#62527A]" />
                        <p className="text-xs leading-7 text-[#89818E]">
                            این ابزار برای آموزش و آگاهی عمومی طراحی شده است و جایگزین
                            معاینه، تشخیص یا مشوره تخصصی صحی نمی‌باشد.
                        </p>
                    </div>
                    <Link
                        href="/calculator"
                        className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#62527A] transition hover:gap-3"
                    >
                        برگشت به محاسبه‌گرها
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
