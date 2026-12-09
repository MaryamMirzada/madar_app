
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    HeartPulse,
    ShieldAlert,
    Info,
    CheckCircle2,
    BookOpen,
    PlayCircle,
    ClipboardList,
    ArrowLeft,
} from "lucide-react";

type Props = {
    gestationalWeek: number;
    articles?: unknown[];
    videos?: unknown[];
};

type EducationItem = {
    id: string;
    title: string;
    href: string;
    description: string;
    image?: string;
    trimester?: number;
};

const trimesterData = [
    {
        id: 1,
        title: "سه‌ماهه اول",
        weeks: "هفته ۱ تا ۱۳",
        start: 0,
        end: 13,
        items: [
            "معاینه عمومی، وزن و فشار خون مادر",
            "آزمایش خون و بررسی کم‌خونی",
            "تعیین گروپ خون و Rh",
            "آزمایش ادرار",
            "غربالگری HIV، سیفلیس و هپاتیت B",
            "سونوگرافی تعیین سن بارداری، در صورت امکان",
            "بررسی سابقه بیماری‌ها و داروها",
        ],
    },
    {
        id: 2,
        title: "سه‌ماهه دوم",
        weeks: "هفته ۱۴ تا ۲۷",
        start: 14,
        end: 27,
        items: [
            "بررسی فشار خون و وزن مادر",
            "بررسی رشد رحم و جنین",
            "سونوگرافی ساختار جنین، هفته ۱۸ تا ۲۲",
            "آزمایش قند خون، معمولاً هفته ۲۴ تا ۲۸",
            "بررسی کم‌خونی در صورت نیاز",
            "بررسی پروتئین ادرار در صورت نیاز",
            "مشوره درباره حرکات جنین",
        ],
    },
    {
        id: 3,
        title: "سه‌ماهه سوم",
        weeks: "هفته ۲۸ تا ولادت",
        start: 28,
        end: 42,
        items: [
            "بررسی فشار خون در هر مراجعه",
            "بررسی رشد و وضعیت قرارگیری جنین",
            "پیگیری حرکات جنین",
            "بررسی کم‌خونی و قند خون در صورت نیاز",
            "بررسی نیاز به Anti-D برای مادران Rh منفی",
            "آزمایش GBS در صورت موجود بودن در پروتوکول محل",
            "آمادگی برای ولادت و وضعیت عاجل",
            "مشوره درباره شیردهی و مراقبت نوزاد",
        ],
    },
];

/* ----------------------------------
   Normalize Education Data
---------------------------------- */

function normalizeEducationItems(
    data: unknown[],
    type: "article" | "video"
): EducationItem[] {
    return data.map((item, index) => {
        const value =
            typeof item === "object" && item !== null
                ? (item as Record<string, unknown>)
                : {};

        const title =
            typeof value.title === "string"
                ? value.title
                : typeof value.name === "string"
                  ? value.name
                  : type === "article"
                    ? "مقاله آموزشی"
                    : "ویدیوی آموزشی";

        const id =
            typeof value.id === "string" ||
            typeof value.id === "number"
                ? String(value.id)
                : `${type}-${index}`;

        const slug =
            typeof value.slug === "string" ? value.slug : "";

        const existingHref =
            typeof value.href === "string"
                ? value.href
                : typeof value.url === "string"
                  ? value.url
                  : "";

        const href =
            existingHref ||
            (type === "article" && slug
                ? `/articles/${slug}`
                : type === "video" && slug
                  ? `/education/${slug}`
                  : type === "article"
                    ? "/articles"
                    : "/education");

        const description =
            typeof value.description === "string"
                ? value.description
                : typeof value.summary === "string"
                  ? value.summary
                  : "";

        const image =
            typeof value.image === "string"
                ? value.image
                : typeof value.thumbnail === "string"
                  ? value.thumbnail
                  : typeof value.thumbnailUrl === "string"
                    ? value.thumbnailUrl
                    : undefined;

        const trimester =
            typeof value.trimester === "number"
                ? value.trimester
                : undefined;

        return {
            id,
            title,
            href,
            description,
            image,
            trimester,
        };
    });
}

/* ----------------------------------
   Blood Pressure Checker
---------------------------------- */

function BloodPressureChecker() {
    const [systolic, setSystolic] = useState("");
    const [diastolic, setDiastolic] = useState("");

    const [error, setError] = useState("");

    const [result, setResult] = useState<{
        level: "normal" | "high" | "urgent" | "low";
        title: string;
        message: string;
        systolicMessage: string;
        diastolicMessage: string;
    } | null>(null);

    function checkPressure() {
        const top = Number(systolic);
        const bottom = Number(diastolic);

        if (
            systolic.trim() === "" ||
            diastolic.trim() === "" ||
            !Number.isFinite(top) ||
            !Number.isFinite(bottom) ||
            top < 50 ||
            top > 250 ||
            bottom < 30 ||
            bottom > 150 ||
            bottom >= top
        ) {
            setResult(null);
            setError("لطفاً عددهای معتبر فشار خون را وارد کنید.");
            return;
        }

        setError("");

        const topHigh = top >= 140;
        const bottomHigh = bottom >= 90;
        const topUrgent = top >= 160;
        const bottomUrgent = bottom >= 110;
        const topLow = top < 90;
        const bottomLow = bottom < 60;

        const systolicMessage = topUrgent
            ? "عدد بالای فشار خون بسیار بلند است."
            : topHigh
              ? "عدد بالای فشار خون بلند است."
              : topLow
                ? "عدد بالای فشار خون پایین است."
                : "عدد بالای فشار خون به آستانه بلند نرسیده است.";

        const diastolicMessage = bottomUrgent
            ? "عدد پایین فشار خون بسیار بلند است."
            : bottomHigh
              ? "عدد پایین فشار خون بلند است."
              : bottomLow
                ? "عدد پایین فشار خون پایین است."
                : "عدد پایین فشار خون به آستانه بلند نرسیده است.";

        if (topUrgent || bottomUrgent) {
            setResult({
                level: "urgent",
                title: "فشار خون بسیار بلند است",
                message:
                    "این وضعیت در دوران بارداری عاجل است. همین حالا به نزدیک‌ترین مرکز صحی یا بخش عاجل مراجعه کنید.",
                systolicMessage,
                diastolicMessage,
            });
            return;
        }

        if (topHigh || bottomHigh) {
            setResult({
                level: "high",
                title: "فشار خون بلند است",
                message:
                    "این اندازه‌گیری نیازمند ارزیابی طبی است. امروز با داکتر یا مرکز صحی تماس بگیرید. این نتیجه به‌تنهایی تشخیص پره‌اکلامپسی نیست.",
                systolicMessage,
                diastolicMessage,
            });
            return;
        }

        if (topLow || bottomLow) {
            setResult({
                level: "low",
                title: "فشار خون پایین است",
                message:
                    "یکی از عددهای فشار خون پایین‌تر از محدوده معمول است. پس از استراحت دوباره اندازه‌گیری کنید. اگر سرگیجه، ضعف، غش یا حال بد دارید، کمک صحی دریافت کنید.",
                systolicMessage,
                diastolicMessage,
            });
            return;
        }

        setResult({
            level: "normal",
            title: "فشار خون به آستانه بلند نرسیده است",
            message:
                "در این اندازه‌گیری هیچ‌یک از دو عدد به آستانه فشار خون بلند نرسیده است. این نتیجه به‌تنهایی سلامت کامل مادر را تأیید نمی‌کند.",
            systolicMessage,
            diastolicMessage,
        });
    }

    const styles = {
        normal: "border-[#B9D1BE] bg-[#EEF5EF] text-[#426B4D]",
        high: "border-amber-300 bg-amber-50 text-amber-900",
        urgent: "border-red-300 bg-red-50 text-red-900",
        low: "border-sky-200 bg-sky-50 text-sky-900",
    };

    return (
        <section className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
            <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                    <HeartPulse size={22} />
                </div>

                <div>
                    <h2 className="font-bold text-[#302B36]">
                        بررسی فشار خون
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        عدد بالا و پایین را وارد کنید.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <label>
                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                        عدد بالا
                    </span>

                    <input
                        type="number"
                        inputMode="numeric"
                        min="50"
                        max="250"
                        placeholder="120"
                        value={systolic}
                        onChange={(e) => {
                            setSystolic(e.target.value);
                            setResult(null);
                            setError("");
                        }}
                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-center outline-none focus:border-[#62527A]"
                        dir="ltr"
                    />
                    <span className="mt-1 block text-xs text-gray-500">
                        سیستولیک
                    </span>
                </label>

                <label>
                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                        عدد پایین
                    </span>

                    <input
                        type="number"
                        inputMode="numeric"
                        min="30"
                        max="150"
                        placeholder="80"
                        value={diastolic}
                        onChange={(e) => {
                            setDiastolic(e.target.value);
                            setResult(null);
                            setError("");
                        }}
                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-center outline-none focus:border-[#62527A]"
                        dir="ltr"
                    />
                    <span className="mt-1 block text-xs text-gray-500">
                        دیاستولیک
                    </span>
                </label>
            </div>

            {error && (
                <p className="mt-3 text-sm text-red-600">{error}</p>
            )}

            <button
                type="button"
                onClick={checkPressure}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#514263]"
            >
                <HeartPulse size={18} />
                بررسی فشار خون
            </button>

            {result && (
                <div
                    role="status"
                    className={`mt-4 rounded-xl border p-4 ${styles[result.level]}`}
                >
                    <div className="flex items-center gap-2">
                        {result.level === "high" ||
                        result.level === "urgent" ? (
                            <ShieldAlert size={20} />
                        ) : (
                            <Info size={20} />
                        )}

                        <h3 className="font-bold">{result.title}</h3>
                    </div>

                    <p className="mt-2 text-sm leading-7">
                        {result.message}
                    </p>

                    <div className="mt-3 space-y-2 rounded-lg bg-white/60 p-3 text-sm">
                        <p className="text-right font-bold" dir="ltr">
                            {systolic}/{diastolic} mmHg
                        </p>
                        <p>• {result.systolicMessage}</p>
                        <p>• {result.diastolicMessage}</p>
                    </div>
                </div>
            )}

            <div className="mt-4 rounded-xl bg-[#FBF9F6] p-3">
                <p className="text-xs leading-7 text-gray-600">
                    فشار ۱۴۰/۹۰ یا بالاتر نیازمند ارزیابی طبی است.
                    فشار ۱۶۰/۱۱۰ یا بالاتر عاجل است. سردرد شدید،
                    تاری دید، درد شدید بالای شکم، دشواری تنفس یا تشنج
                    نیز نیازمند کمک عاجل است.
                </p>
            </div>
        </section>
    );
}

/* ----------------------------------
   Trimester Checkups
---------------------------------- */

function TrimesterCheckups({
    gestationalWeek,
}: {
    gestationalWeek: number;
}) {
    const currentTrimester =
        gestationalWeek < 14 ? 1 : gestationalWeek < 28 ? 2 : 3;

    return (
        <section className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
            <div className="mb-4 flex items-center gap-3">
                <ClipboardList size={22} className="text-[#62527A]" />
                <div>
                    <h2 className="font-bold text-[#302B36]">
                        معاینات دوران بارداری
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        لست معاینات هر سه‌ماهه
                    </p>
                </div>
            </div>

            <div className="space-y-3">
                {trimesterData.map((trimester) => {
                    const active =
                        currentTrimester === trimester.id;

                    return (
                        <div
                            key={trimester.id}
                            className={`rounded-xl border p-4 ${
                                active
                                    ? "border-[#9EB7A5] bg-[#F5F8F5]"
                                    : "border-[#EEE9F1] bg-[#FBF9F6]"
                            }`}
                        >
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h3 className="text-sm font-bold text-[#302B36]">
                                        {trimester.title}
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {trimester.weeks}
                                    </p>
                                </div>

                                {active && (
                                    <span className="rounded-full bg-[#E3EEE5] px-3 py-1 text-xs font-semibold text-[#52765E]">
                                        مرحله فعلی
                                    </span>
                                )}
                            </div>

                            <ul className="grid gap-2 sm:grid-cols-2">
                                {trimester.items.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-2 text-xs leading-6 text-[#514B57]"
                                    >
                                        <CheckCircle2
                                            size={15}
                                            className="mt-1 shrink-0 text-[#8BA991]"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>

            <p className="mt-4 text-xs leading-6 text-gray-500">
                این لست عمومی است. داکتر یا قابله بر اساس وضعیت مادر
                تعیین می‌کند کدام آزمایش‌ها ضروری است.
            </p>
        </section>
    );
}

/* ----------------------------------
   Education Recommendations
---------------------------------- */

function EducationRecommendations({
    articles,
    videos,
    trimester,
}: {
    articles: EducationItem[];
    videos: EducationItem[];
    trimester: number;
}) {
    const recommendedArticles = articles
        .filter(
            (item) =>
                item.trimester === undefined ||
                item.trimester === trimester
        )
        .slice(0, 3);

    const recommendedVideos = videos
        .filter(
            (item) =>
                item.trimester === undefined ||
                item.trimester === trimester
        )
        .slice(0, 3);

    return (
        <section className="space-y-4">
            <div>
                <h2 className="text-lg font-bold text-[#302B36]">
                    آموزش‌های پیشنهادی برای شما
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    مطالب مرتبط با مرحله فعلی بارداری شما
                </p>
            </div>

            <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <BookOpen size={20} className="text-[#62527A]" />
                        <h3 className="font-bold text-[#302B36]">
                            مقاله‌های پیشنهادی
                        </h3>
                    </div>

                    <Link
                        href="/articles"
                        className="flex items-center gap-1 text-xs font-semibold text-[#62527A]"
                    >
                        همه مقاله‌ها
                        <ArrowLeft size={14} />
                    </Link>
                </div>

                {recommendedArticles.length > 0 ? (
                    <div className="space-y-3">
                        {recommendedArticles.map((article) => (
                            <Link
                                key={article.id}
                                href={article.href}
                                className="flex items-center justify-between gap-3 rounded-xl bg-[#FBF9F6] p-3 transition hover:bg-[#F0ECF5]"
                            >
                                <div>
                                    <h4 className="text-sm font-semibold text-[#302B36]">
                                        {article.title}
                                    </h4>

                                    {article.description && (
                                        <p className="mt-1 text-xs leading-6 text-gray-500">
                                            {article.description}
                                        </p>
                                    )}
                                </div>

                                <ArrowLeft
                                    size={17}
                                    className="shrink-0 text-[#62527A]"
                                />
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">
                        هنوز مقاله‌ای ثبت نشده است.
                    </p>
                )}
            </div>

            <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <PlayCircle size={20} className="text-[#62527A]" />
                        <h3 className="font-bold text-[#302B36]">
                            ویدیوهای آموزشی
                        </h3>
                    </div>

                    <Link
                        href="/education"
                        className="flex items-center gap-1 text-xs font-semibold text-[#62527A]"
                    >
                        همه ویدیوها
                        <ArrowLeft size={14} />
                    </Link>
                </div>

                {recommendedVideos.length > 0 ? (
                    <div className="grid gap-3 sm:grid-cols-2">
                        {recommendedVideos.map((video) => (
                            <Link
                                key={video.id}
                                href={video.href}
                                className="overflow-hidden rounded-xl border border-[#EEE9F1] transition hover:border-[#AFA0C8]"
                            >
                                {video.image ? (
                                    <img
                                        src={video.image}
                                        alt={video.title}
                                        className="h-32 w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-28 items-center justify-center bg-[#F0ECF5] text-[#62527A]">
                                        <PlayCircle size={34} />
                                    </div>
                                )}

                                <div className="p-3">
                                    <h4 className="text-sm font-semibold text-[#302B36]">
                                        {video.title}
                                    </h4>

                                    {video.description && (
                                        <p className="mt-1 text-xs leading-6 text-gray-500">
                                            {video.description}
                                        </p>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500">
                        هنوز ویدیویی ثبت نشده است.
                    </p>
                )}
            </div>
        </section>
    );
}

/* ----------------------------------
   Main Component
---------------------------------- */

export default function PregnancyCareSections({
    gestationalWeek,
    articles = [],
    videos = [],
}: Props) {
    const safeWeek = Number.isFinite(gestationalWeek)
        ? Math.max(0, gestationalWeek)
        : 0;

    const trimester =
        safeWeek < 14 ? 1 : safeWeek < 28 ? 2 : 3;

    const normalizedArticles = normalizeEducationItems(
        articles,
        "article"
    );

    const normalizedVideos = normalizeEducationItems(
        videos,
        "video"
    );

    return (
        <div className="space-y-6">
            <BloodPressureChecker />

            <TrimesterCheckups
                gestationalWeek={safeWeek}
            />

            <EducationRecommendations
                articles={normalizedArticles}
                videos={normalizedVideos}
                trimester={trimester}
            />
        </div>
    );
}


/* ----------------------------------
   EDD Calculator
---------------------------------- */

function EDDCalculator({
    lastPeriod,
    onLastPeriodChange,
}: {
    lastPeriod: string;
    onLastPeriodChange: (value: string) => void;
}) {
    const pregnancyInfo = (() => {
        if (!lastPeriod) return null;

        const [year, month, day] = lastPeriod.split("-").map(Number);

        if (!year || !month || !day) return null;

        const startDate = new Date(
            Date.UTC(year, month - 1, day)
        );

        const today = new Date();
        const todayUTC = Date.UTC(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        const startUTC = startDate.getTime();

        if (
            startDate.getUTCFullYear() !== year ||
            startDate.getUTCMonth() !== month - 1 ||
            startDate.getUTCDate() !== day ||
            startUTC > todayUTC
        ) {
            return null;
        }

        const daysPassed = Math.floor(
            (todayUTC - startUTC) / 86400000
        );

        const weeks = Math.floor(daysPassed / 7);
        const remainingDays = daysPassed % 7;

        const dueDate = new Date(
            startUTC + 280 * 86400000
        );

        const formattedDate = new Intl.DateTimeFormat("fa-AF", {
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "UTC",
        }).format(dueDate);

        return {
            weeks,
            remainingDays,
            dueDate: formattedDate,
            isOverdue: daysPassed > 280,
        };
    })();

    return (
        <section className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
            <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                    <CalendarDays size={22} />
                </div>

                <div>
                    <h2 className="font-bold text-[#302B36]">
                        محاسبه تاریخ احتمالی ولادت
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        تاریخ اولین روز آخرین قاعدگی خود را وارد کنید.
                    </p>
                </div>
            </div>

            <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                    تاریخ آخرین قاعدگی
                </span>

                <input
                    type="date"
                    value={lastPeriod}
                    max={new Date().toLocaleDateString("en-CA")}
                    onChange={(e) => onLastPeriodChange(e.target.value)}
                    className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                    dir="ltr"
                />
            </label>

            {lastPeriod && !pregnancyInfo && (
                <p className="mt-3 text-sm text-red-600">
                    لطفاً یک تاریخ معتبر در گذشته انتخاب کنید.
                </p>
            )}

            {pregnancyInfo && (
                <div className="mt-5 space-y-3">
                    <div className="rounded-xl bg-[#F0ECF5] p-4">
                        <p className="text-sm text-[#62527A]">
                            تاریخ احتمالی ولادت (EDD)
                        </p>

                        <p className="mt-2 text-xl font-bold text-[#302B36]">
                            {pregnancyInfo.dueDate}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-[#FBF9F6] p-4">
                            <p className="text-xs text-gray-500">
                                هفته بارداری
                            </p>
                            <p className="mt-2 text-lg font-bold text-[#302B36]">
                                {pregnancyInfo.weeks}
                            </p>
                        </div>

                        <div className="rounded-xl bg-[#FBF9F6] p-4">
                            <p className="text-xs text-gray-500">
                                روز اضافه
                            </p>
                            <p className="mt-2 text-lg font-bold text-[#302B36]">
                                {pregnancyInfo.remainingDays}
                            </p>
                        </div>
                    </div>

                    {pregnancyInfo.isOverdue && (
                        <p className="rounded-xl bg-amber-50 p-3 text-xs leading-6 text-amber-900">
                            تاریخ تخمینی ولادت گذشته است. برای بررسی
                            وضعیت مادر و جنین با مرکز صحی یا داکتر
                            تماس بگیرید.
                        </p>
                    )}
                </div>
            )}

            <p className="mt-4 text-xs leading-6 text-gray-500">
                این تاریخ تخمینی است و بر اساس چرخه ۲۸ روزه محاسبه
                می‌شود. سونوگرافی و نظر داکتر ممکن است تاریخ ولادت
                را تغییر دهد.
            </p>
        </section>
    );
}
