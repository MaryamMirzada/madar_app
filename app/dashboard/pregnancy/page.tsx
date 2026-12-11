
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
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
    CalendarDays,
    Syringe,
    Plus,
    Trash2,
    Clock3,
    Pill,
    Stethoscope,
    AlertTriangle,
    FileText,
    X,
    Baby,
    Activity,
    Bell,
    Save,
} from "lucide-react";

/* ----------------------------------
   Types
---------------------------------- */

type Props = {
    gestationalWeek: number;
    articles?: unknown[];
    videos?: unknown[];
    lastPeriod?: string;
    onLastPeriodChange?: (value: string) => void;
};

type EducationItem = {
    id: string;
    title: string;
    href: string;
    description: string;
    image?: string;
    trimester?: number;
};

type VaccineRecord = {
    id: string;
    dose: string;
    date: string;
    note: string;
};

type VisitRecord = {
    id: string;
    date: string;
    doctor: string;
    bloodPressure: string;
    weight: string;
    reason: string;
    result: string;
    nextVisit: string;
};

type Medicine = {
    id: string;
    name: string;
    time: string;
    instructions: string;
    active: boolean;
};

type MedicineLog = {
    id: string;
    medicineId: string;
    date: string;
    time: string;
};

/* ----------------------------------
   Storage Helpers
---------------------------------- */

function readStorage<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;

    try {
        const saved = localStorage.getItem(key);
        return saved ? (JSON.parse(saved) as T) : fallback;
    } catch {
        return fallback;
    }
}

function saveStorage<T>(key: string, value: T) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("MADAR storage error:", error);
    }
}

function todayKey() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatDate(value: string) {
    if (!value) return "تعیین نشده";

    const date = new Date(`${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function createId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/* ----------------------------------
   Education Data
---------------------------------- */

const trimesterData = [
    {
        id: 1,
        title: "سه‌ماهه اول",
        weeks: "هفته ۱ تا ۱۳",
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

        return { id, title, href, description, image, trimester };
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
            !systolic.trim() ||
            !diastolic.trim() ||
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
        } else if (topHigh || bottomHigh) {
            setResult({
                level: "high",
                title: "فشار خون بلند است",
                message:
                    "این اندازه‌گیری نیازمند ارزیابی طبی است. امروز با داکتر یا مرکز صحی تماس بگیرید. این نتیجه به‌تنهایی تشخیص پره‌اکلامپسی نیست.",
                systolicMessage,
                diastolicMessage,
            });
        } else if (topLow || bottomLow) {
            setResult({
                level: "low",
                title: "فشار خون پایین است",
                message:
                    "پس از استراحت دوباره اندازه‌گیری کنید. اگر سرگیجه، ضعف، غش یا حال بد دارید، کمک صحی دریافت کنید.",
                systolicMessage,
                diastolicMessage,
            });
        } else {
            setResult({
                level: "normal",
                title: "فشار خون به آستانه بلند نرسیده است",
                message:
                    "در این اندازه‌گیری هیچ‌یک از دو عدد به آستانه فشار خون بلند نرسیده است. این نتیجه به‌تنهایی سلامت کامل مادر را تأیید نمی‌کند.",
                systolicMessage,
                diastolicMessage,
            });
        }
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
   Mother's Vaccine Booklet
---------------------------------- */

function VaccineBooklet() {
    const [records, setRecords] = useState<VaccineRecord[]>([]);
    const [loaded, setLoaded] = useState(false);

    const [dose, setDose] = useState("دوز اول");
    const [date, setDate] = useState(todayKey());
    const [note, setNote] = useState("");

    useEffect(() => {
        setRecords(
            readStorage<VaccineRecord[]>("madar-vaccine-records", [])
        );
        setLoaded(true);
    }, []);

    useEffect(() => {
        if (loaded) {
            saveStorage("madar-vaccine-records", records);
        }
    }, [records, loaded]);

    function addRecord(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!date) return;

        setRecords((previous) => [
            ...previous,
            {
                id: createId(),
                dose,
                date,
                note: note.trim(),
            },
        ]);

        setNote("");
        setDose("دوز دوم");
    }

    function removeRecord(id: string) {
        setRecords((previous) =>
            previous.filter((item) => item.id !== id)
        );
    }

    return (
        <section className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
            <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-[#EAF1EB] p-3 text-[#688B70]">
                    <Syringe size={23} />
                </div>
                <div>
                    <h2 className="font-bold text-[#302B36]">
                        دفترچه واکسین مادر
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        ثبت واکسین کزاز و تاریخ دریافت دوزها
                    </p>
                </div>
            </div>

            <div className="rounded-xl bg-[#F5F8F5] p-4">
                <h3 className="text-sm font-bold text-[#52765E]">
                    واکسین کزاز (Td)
                </h3>
                <p className="mt-2 text-xs leading-7 text-gray-600">
                    واکسین Td برای محافظت مادر و نوزاد در برابر کزاز
                    اهمیت دارد. تعداد دوزها و زمان دریافت آن به سابقه
                    واکسیناسیون قبلی مادر بستگی دارد. قابله یا کارمند
                    صحی باید برنامه مناسب را تعیین کند.
                </p>
            </div>

            <form onSubmit={addRecord} className="mt-5 space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            دوز واکسین
                        </span>
                        <select
                            value={dose}
                            onChange={(e) => setDose(e.target.value)}
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                        >
                            <option>دوز اول</option>
                            <option>دوز دوم</option>
                            <option>دوز سوم</option>
                            <option>دوز چهارم</option>
                            <option>دوز پنجم</option>
                            <option>دوز یادآور</option>
                        </select>
                    </label>

                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            تاریخ دریافت
                        </span>
                        <input
                            required
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                            dir="ltr"
                        />
                    </label>
                </div>

                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                        یادداشت
                    </span>
                    <textarea
                        rows={2}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="نام مرکز صحی یا معلومات واکسین..."
                        className="w-full resize-none rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                    />
                </label>

                <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#514263]"
                >
                    <Plus size={17} />
                    ثبت واکسین
                </button>
            </form>

            <div className="mt-5">
                <h3 className="mb-3 text-sm font-bold text-[#302B36]">
                    تاریخچه واکسین‌ها
                </h3>

                {records.length === 0 ? (
                    <div className="rounded-xl bg-[#FBF9F6] p-5 text-center">
                        <Syringe
                            size={26}
                            className="mx-auto text-[#AFA0C8]"
                        />
                        <p className="mt-2 text-xs text-gray-500">
                            هنوز واکسینی ثبت نشده است.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {records
                            .slice()
                            .sort((a, b) => b.date.localeCompare(a.date))
                            .map((record) => (
                                <div
                                    key={record.id}
                                    className="flex items-start gap-3 rounded-xl border border-[#EEE9F1] p-3"
                                >
                                    <div className="rounded-lg bg-[#EAF1EB] p-2 text-[#688B70]">
                                        <CheckCircle2 size={19} />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-bold text-[#302B36]">
                                            واکسین Td - {record.dose}
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {formatDate(record.date)}
                                        </p>
                                        {record.note && (
                                            <p className="mt-2 text-xs leading-6 text-gray-500">
                                                {record.note}
                                            </p>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeRecord(record.id)}
                                        aria-label="حذف واکسین"
                                        className="rounded-lg p-2 text-red-400 hover:bg-red-50"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                    </div>
                )}
            </div>

            <p className="mt-4 text-xs leading-6 text-gray-500">
                ثبت واکسین در این دفترچه جای کارت رسمی واکسین یا مشوره
                مرکز صحی را نمی‌گیرد. دوز بعدی را مطابق سابقه واکسین
                و برنامه کارمند صحی تعیین کنید.
            </p>
        </section>
    );
}

/* ----------------------------------
   Doctor Visit Booklet
---------------------------------- */

function DoctorVisitBooklet() {
    const [records, setRecords] = useState<VisitRecord[]>([]);
    const [loaded, setLoaded] = useState(false);

    const [date, setDate] = useState(todayKey());
    const [doctor, setDoctor] = useState("");
    const [bloodPressure, setBloodPressure] = useState("");
    const [weight, setWeight] = useState("");
    const [reason, setReason] = useState("");
    const [result, setResult] = useState("");
    const [nextVisit, setNextVisit] = useState("");

    useEffect(() => {
        setRecords(
            readStorage<VisitRecord[]>("madar-doctor-visits", [])
        );
        setLoaded(true);
    }, []);

    useEffect(() => {
        if (loaded) {
            saveStorage("madar-doctor-visits", records);
        }
    }, [records, loaded]);

    function addVisit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setRecords((previous) => [
            ...previous,
            {
                id: createId(),
                date,
                doctor: doctor.trim(),
                bloodPressure: bloodPressure.trim(),
                weight: weight.trim(),
                reason: reason.trim(),
                result: result.trim(),
                nextVisit,
            },
        ]);

        setDoctor("");
        setBloodPressure("");
        setWeight("");
        setReason("");
        setResult("");
        setNextVisit("");
    }

    function deleteVisit(id: string) {
        setRecords((previous) =>
            previous.filter((record) => record.id !== id)
        );
    }

    return (
        <section className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
            <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                    <Stethoscope size={23} />
                </div>
                <div>
                    <h2 className="font-bold text-[#302B36]">
                        دفترچه ویزیت داکتر
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        تاریخچه معاینات و ملاقات‌های صحی مادر
                    </p>
                </div>
            </div>

            <form onSubmit={addVisit} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            تاریخ ویزیت
                        </span>
                        <input
                            type="date"
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                            dir="ltr"
                        />
                    </label>

                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            نام داکتر یا قابله
                        </span>
                        <input
                            value={doctor}
                            onChange={(e) => setDoctor(e.target.value)}
                            placeholder="نام داکتر"
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                        />
                    </label>

                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            فشار خون
                        </span>
                        <input
                            value={bloodPressure}
                            onChange={(e) => setBloodPressure(e.target.value)}
                            placeholder="مثلاً 120/80"
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                            dir="ltr"
                        />
                    </label>

                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            وزن مادر (کیلوگرام)
                        </span>
                        <input
                            type="number"
                            min="1"
                            step="0.1"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            placeholder="مثلاً 65"
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                        />
                    </label>
                </div>

                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                        دلیل مراجعه
                    </span>
                    <input
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="مثلاً معاینه معمول بارداری"
                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                    />
                </label>

                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                        نتیجه معاینه و توصیه داکتر
                    </span>
                    <textarea
                        rows={3}
                        value={result}
                        onChange={(e) => setResult(e.target.value)}
                        placeholder="نتیجه معاینه، آزمایش‌ها و توصیه‌ها..."
                        className="w-full resize-none rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                    />
                </label>

                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                        تاریخ ویزیت بعدی
                    </span>
                    <input
                        type="date"
                        value={nextVisit}
                        onChange={(e) => setNextVisit(e.target.value)}
                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                        dir="ltr"
                    />
                </label>

                <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#514263]"
                >
                    <Save size={17} />
                    ثبت ویزیت
                </button>
            </form>

            <div className="mt-6">
                <h3 className="mb-3 text-sm font-bold text-[#302B36]">
                    تاریخچه ویزیت‌ها
                </h3>

                {records.length === 0 ? (
                    <div className="rounded-xl bg-[#FBF9F6] p-5 text-center">
                        <FileText
                            size={26}
                            className="mx-auto text-[#AFA0C8]"
                        />
                        <p className="mt-2 text-xs text-gray-500">
                            هنوز ویزیتی ثبت نشده است.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {records
                            .slice()
                            .sort((a, b) => b.date.localeCompare(a.date))
                            .map((record) => (
                                <div
                                    key={record.id}
                                    className="rounded-xl border border-[#EEE9F1] p-4"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h4 className="text-sm font-bold text-[#302B36]">
                                                ویزیت {formatDate(record.date)}
                                            </h4>
                                            {record.doctor && (
                                                <p className="mt-1 text-xs text-gray-500">
                                                    داکتر: {record.doctor}
                                                </p>
                                            )}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => deleteVisit(record.id)}
                                            aria-label="حذف ویزیت"
                                            className="rounded-lg p-2 text-red-400 hover:bg-red-50"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>

                                    <div className="mt-3 grid grid-cols-2 gap-2">
                                        {record.bloodPressure && (
                                            <div className="rounded-lg bg-[#FBF9F6] p-2">
                                                <p className="text-[11px] text-gray-500">
                                                    فشار خون
                                                </p>
                                                <p className="mt-1 text-sm font-bold text-[#302B36]" dir="ltr">
                                                    {record.bloodPressure}
                                                </p>
                                            </div>
                                        )}
                                        {record.weight && (
                                            <div className="rounded-lg bg-[#FBF9F6] p-2">
                                                <p className="text-[11px] text-gray-500">
                                                    وزن
                                                </p>
                                                <p className="mt-1 text-sm font-bold text-[#302B36]">
                                                    {record.weight} kg
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {record.reason && (
                                        <p className="mt-3 text-xs leading-6 text-gray-600">
                                            <strong>دلیل مراجعه:</strong> {record.reason}
                                        </p>
                                    )}

                                    {record.result && (
                                        <p className="mt-2 whitespace-pre-wrap text-xs leading-6 text-gray-600">
                                            <strong>نتیجه:</strong> {record.result}
                                        </p>
                                    )}

                                    {record.nextVisit && (
                                        <p className="mt-3 flex items-center gap-2 rounded-lg bg-[#EAF1EB] p-2 text-xs font-semibold text-[#52765E]">
                                            <CalendarDays size={15} />
                                            ویزیت بعدی: {formatDate(record.nextVisit)}
                                        </p>
                                    )}
                                </div>
                            ))}
                    </div>
                )}
            </div>
        </section>
    );
}

/* ----------------------------------
   Medicine Reminders
---------------------------------- */

function MedicineReminders() {
    const [medicines, setMedicines] = useState<Medicine[]>([]);
    const [logs, setLogs] = useState<MedicineLog[]>([]);
    const [loaded, setLoaded] = useState(false);

    const [name, setName] = useState("فولیک اسید");
    const [time, setTime] = useState("08:00");
    const [instructions, setInstructions] = useState("");

    useEffect(() => {
        setMedicines(
            readStorage<Medicine[]>("madar-medicines", [])
        );
        setLogs(
            readStorage<MedicineLog[]>("madar-medicine-logs", [])
        );
        setLoaded(true);
    }, []);

    useEffect(() => {
        if (!loaded) return;
        saveStorage("madar-medicines", medicines);
        saveStorage("madar-medicine-logs", logs);
    }, [medicines, logs, loaded]);

    const today = todayKey();

    function addMedicine(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!name.trim() || !time) return;

        setMedicines((previous) => [
            ...previous,
            {
                id: createId(),
                name: name.trim(),
                time,
                instructions: instructions.trim(),
                active: true,
            },
        ]);

        setInstructions("");
    }

    function toggleMedicine(id: string) {
        setMedicines((previous) =>
            previous.map((medicine) =>
                medicine.id === id
                    ? { ...medicine, active: !medicine.active }
                    : medicine
            )
        );
    }

    function deleteMedicine(id: string) {
        setMedicines((previous) =>
            previous.filter((medicine) => medicine.id !== id)
        );
        setLogs((previous) =>
            previous.filter((log) => log.medicineId !== id)
        );
    }

    function markTaken(medicine: Medicine) {
        const alreadyTaken = logs.some(
            (log) =>
                log.medicineId === medicine.id &&
                log.date === today &&
                log.time === medicine.time
        );

        if (alreadyTaken) {
            setLogs((previous) =>
                previous.filter(
                    (log) =>
                        !(
                            log.medicineId === medicine.id &&
                            log.date === today &&
                            log.time === medicine.time
                        )
                )
            );
            return;
        }

        setLogs((previous) => [
            ...previous,
            {
                id: createId(),
                medicineId: medicine.id,
                date: today,
                time: medicine.time,
            },
        ]);
    }

    const activeMedicines = medicines
        .filter((medicine) => medicine.active)
        .sort((a, b) => a.time.localeCompare(b.time));

    return (
        <section className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
            <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-[#F7F1E5] p-3 text-[#A68B50]">
                    <Pill size={23} />
                </div>
                <div>
                    <h2 className="font-bold text-[#302B36]">
                        یادآوری دواهای مادر
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                        تنظیم ساعت و ثبت مصرف دواهای روزانه
                    </p>
                </div>
            </div>

            <div className="mb-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F2EEF6] p-4">
                    <Pill size={20} className="mb-2 text-[#62527A]" />
                    <h3 className="text-sm font-bold text-[#62527A]">
                        فولیک اسید
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-gray-600">
                        برای رشد و تکامل سیستم عصبی جنین اهمیت دارد.
                        مقدار و مدت مصرف را مطابق توصیه کارمند صحی تنظیم کنید.
                    </p>
                </div>

                <div className="rounded-xl bg-[#EAF1EB] p-4">
                    <HeartPulse size={20} className="mb-2 text-[#688B70]" />
                    <h3 className="text-sm font-bold text-[#52765E]">
                        کلسیم
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-gray-600">
                        ممکن است در دوران بارداری بر اساس نیاز مادر توصیه شود.
                        مقدار مصرف را داکتر یا قابله تعیین می‌کند.
                    </p>
                </div>
            </div>

            <form onSubmit={addMedicine} className="space-y-3">
                <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                        نام دوا
                    </span>
                    <select
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                    >
                        <option value="فولیک اسید">فولیک اسید</option>
                        <option value="کلسیم">کلسیم</option>
                        <option value="آهن">آهن</option>
                        <option value="ویتامین D">ویتامین D</option>
                        <option value="سایر دواهای تجویزشده">
                            سایر دواهای تجویزشده
                        </option>
                    </select>
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            ساعت یادآوری
                        </span>
                        <input
                            type="time"
                            required
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                            dir="ltr"
                        />
                    </label>

                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            توضیحات
                        </span>
                        <input
                            value={instructions}
                            onChange={(e) => setInstructions(e.target.value)}
                            placeholder="مثلاً بعد از غذا"
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-3 py-3 text-sm outline-none focus:border-[#62527A]"
                        />
                    </label>
                </div>

                <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#514263]"
                >
                    <Plus size={17} />
                    افزودن یادآوری دوا
                </button>
            </form>

            <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#302B36]">
                        برنامه دواهای من
                    </h3>
                    <span className="text-xs text-gray-500">
                        {activeMedicines.length} یادآوری فعال
                    </span>
                </div>

                {medicines.length === 0 ? (
                    <div className="rounded-xl bg-[#FBF9F6] p-5 text-center">
                        <Bell
                            size={26}
                            className="mx-auto text-[#AFA0C8]"
                        />
                        <p className="mt-2 text-xs text-gray-500">
                            هنوز یادآوری دوا اضافه نکرده‌اید.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {medicines.map((medicine) => {
                            const taken = logs.some(
                                (log) =>
                                    log.medicineId === medicine.id &&
                                    log.date === today &&
                                    log.time === medicine.time
                            );

                            return (
                                <div
                                    key={medicine.id}
                                    className={`rounded-xl border p-3 ${medicine.active
                                            ? "border-[#EEE9F1] bg-white"
                                            : "border-gray-200 bg-gray-50 opacity-60"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-[#F2EEF6] p-2 text-[#62527A]">
                                            <Pill size={19} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h4 className="text-sm font-bold text-[#302B36]">
                                                {medicine.name}
                                            </h4>
                                            <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                                <Clock3 size={13} />
                                                {medicine.time}
                                            </p>
                                            {medicine.instructions && (
                                                <p className="mt-1 text-xs text-gray-500">
                                                    {medicine.instructions}
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => deleteMedicine(medicine.id)}
                                            aria-label="حذف یادآوری"
                                            className="rounded-lg p-2 text-red-400 hover:bg-red-50"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>

                                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                                        <button
                                            type="button"
                                            onClick={() => toggleMedicine(medicine.id)}
                                            className="text-xs font-semibold text-[#62527A]"
                                        >
                                            {medicine.active
                                                ? "غیرفعال کردن"
                                                : "فعال کردن"}
                                        </button>

                                        {medicine.active && (
                                            <button
                                                type="button"
                                                onClick={() => markTaken(medicine)}
                                                className={`rounded-lg px-3 py-2 text-xs font-semibold ${taken
                                                        ? "bg-[#EAF1EB] text-[#52765E]"
                                                        : "bg-[#62527A] text-white"
                                                    }`}
                                            >
                                                {taken
                                                    ? "مصرف شد ✓"
                                                    : "ثبت مصرف امروز"}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            <p className="mt-4 rounded-xl bg-[#FBF9F6] p-3 text-xs leading-6 text-gray-600">
                این بخش فقط یادآور است و خودش اعلان سیستم یا زنگ تلفن
                ایجاد نمی‌کند. مقدار و زمان مصرف فولیک اسید، کلسیم،
                آهن و سایر دواها باید مطابق نسخه داکتر باشد.
            </p>
        </section>
    );
}

/* ----------------------------------
   Pregnancy Danger Signs
---------------------------------- */

function PregnancyDangerSigns() {
    const dangerSigns = [
        {
            title: "خون‌ریزی از مهبل",
            description:
                "هرگونه خون‌ریزی در دوران بارداری باید توسط کارمند صحی بررسی شود.",
        },
        {
            title: "سردرد شدید یا تاری دید",
            description:
                "سردرد شدید، دید تار، دیدن نورهای درخشان یا درد شدید بالای شکم می‌تواند نشانه مشکل جدی باشد.",
        },
        {
            title: "درد شدید شکم",
            description:
                "درد شدید، دوام‌دار یا غیرمعمول شکم نیازمند بررسی فوری است.",
        },
        {
            title: "خروج آب از مهبل",
            description:
                "اگر مایع از مهبل خارج می‌شود یا احتمال پاره‌شدن کیسه آب وجود دارد، با مرکز صحی تماس بگیرید.",
        },
        {
            title: "کاهش یا توقف حرکات جنین",
            description:
                "اگر پس از زمانی که معمولاً حرکات جنین را احساس می‌کنید، حرکت‌ها کمتر یا متوقف شد، فوراً بررسی شوید.",
        },
        {
            title: "تب بلند یا لرزه",
            description:
                "تب، لرزه یا احساس بیماری شدید در بارداری نیازمند ارزیابی طبی است.",
        },
        {
            title: "دشواری تنفس یا درد سینه",
            description:
                "دشواری شدید تنفس، درد سینه یا تپش قلب همراه با ضعف، وضعیت عاجل است.",
        },
        {
            title: "تشنج یا بی‌هوشی",
            description:
                "تشنج، بی‌هوشی یا گیجی شدید نیازمند کمک عاجل است.",
        },
        {
            title: "استفراغ شدید و ناتوانی در نوشیدن آب",
            description:
                "اگر نمی‌توانید مایعات را نگه دارید یا نشانه‌های کم‌آبی دارید، کمک صحی دریافت کنید.",
        },
        {
            title: "تورم ناگهانی صورت و دست‌ها",
            description:
                "تورم ناگهانی، به‌ویژه همراه با سردرد یا تاری دید، باید فوراً بررسی شود.",
        },
    ];

    return (
        <section className="overflow-hidden rounded-2xl border border-red-200 bg-white">
            <div className="bg-red-50 p-5">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-red-100 p-3 text-red-700">
                        <AlertTriangle size={24} />
                    </div>
                    <div>
                        <h2 className="font-bold text-red-900">
                            علایم خطر در دوران بارداری
                        </h2>
                        <p className="mt-1 text-xs text-red-800">
                            این نشانه‌ها را جدی بگیرید.
                        </p>
                    </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-red-900">
                    اگر هر یک از علایم زیر را دارید، منتظر نوبت بعدی
                    معاینه نمانید. فوراً به نزدیک‌ترین مرکز صحی یا
                    بخش عاجل مراجعه کنید. در صورت امکان از یک نفر
                    بخواهید همراه شما باشد.
                </p>
            </div>

            <div className="divide-y divide-[#F2E9E9] p-5">
                {dangerSigns.map((sign, index) => (
                    <div
                        key={sign.title}
                        className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                    >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-50 text-xs font-bold text-red-700">
                            {index + 1}
                        </span>
                        <div>
                            <h3 className="text-sm font-bold text-[#302B36]">
                                {sign.title}
                            </h3>
                            <p className="mt-1 text-xs leading-7 text-gray-600">
                                {sign.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="border-t border-red-100 bg-red-50 p-4">
                <p className="text-xs font-semibold leading-7 text-red-900">
                    در وضعیت عاجل، از خوددرمانی یا مصرف دوا بدون
                    مشوره خودداری کنید و مراجعه به مرکز صحی را به تأخیر
                    نیندازید.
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
                    const active = currentTrimester === trimester.id;

                    return (
                        <div
                            key={trimester.id}
                            className={`rounded-xl border p-4 ${active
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
   EDD Calculator
---------------------------------- */

function EDDCalculator({
    lastPeriod,
    onLastPeriodChange,
}: {
    lastPeriod: string;
    onLastPeriodChange?: (value: string) => void;
}) {
    const pregnancyInfo = useMemo(() => {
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

        const dueDate = new Date(startUTC + 280 * 86400000);

        return {
            weeks,
            remainingDays,
            dueDate: new Intl.DateTimeFormat("fa-AF", {
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
            }).format(dueDate),
            isOverdue: daysPassed > 280,
        };
    }, [lastPeriod]);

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
                    max={todayKey()}
                    onChange={(e) =>
                        onLastPeriodChange?.(e.target.value)
                    }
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

/* ----------------------------------
   Main Component
---------------------------------- */

export default function PregnancyCareSections({
    gestationalWeek,
    articles = [],
    videos = [],
    lastPeriod = "",
    onLastPeriodChange,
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
        <div className="space-y-6" dir="rtl">
            {/* تاریخ احتمالی ولادت */}
            <EDDCalculator
                lastPeriod={lastPeriod}
                onLastPeriodChange={onLastPeriodChange}
            />

            {/* فشار خون */}
            <BloodPressureChecker />

            {/* علایم خطر */}
            <PregnancyDangerSigns />

            {/* دفترچه واکسین */}
            <VaccineBooklet />

            {/* دفترچه ویزیت */}
            <DoctorVisitBooklet />

            {/* یادآوری دواها */}
            <MedicineReminders />

            {/* معاینات سه‌ماهه */}
            <TrimesterCheckups
                gestationalWeek={safeWeek}
            />

            {/* آموزش‌ها */}
            <EducationRecommendations
                articles={normalizedArticles}
                videos={normalizedVideos}
                trimester={trimester}
            />

            <div className="rounded-2xl border border-[#EEE9F1] bg-[#FBF9F6] p-4">
                <div className="flex items-start gap-3">
                    <Info
                        size={20}
                        className="mt-1 shrink-0 text-[#62527A]"
                    />
                    <p className="text-xs leading-7 text-[#62527A]">
                        معلومات این صفحه برای آموزش و ثبت سوابق شخصی است
                        و جایگزین معاینه، تشخیص یا نسخه داکتر نمی‌شود.
                        برای واکسین، آزمایش‌ها و مصرف دواها با داکتر
                        یا قابله مشوره کنید.
                    </p>
                </div>
            </div>
        </div>
    );
}
