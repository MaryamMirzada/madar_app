
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
    Activity,
    Baby,
    CalendarDays,
    ChartLine,
    ChevronDown,
    CircleHelp,
    Ruler,
    Scale,
    Trash2,
    Plus,
    TrendingUp,
    Info,
    ClipboardList,
    Heart,
    Pencil,
    Save,
    X,
} from "lucide-react";

type GrowthEntry = {
    id: string;
    date: string;
    weight: number;
    height: number;
    head: number;
    ageMonths: number | null;
    note: string;
};

type BabyProfile = {
    name: string;
    birthDate: string;
};

const STORAGE_KEY = "madar-baby-growth-entries";
const PROFILE_KEY = "madar-baby-growth-profile";

const today = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const formatDate = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

function calculateAgeMonths(birthDate: string, measurementDate: string) {
    if (!birthDate || !measurementDate) return null;

    const birth = new Date(`${birthDate}T12:00:00`);
    const measured = new Date(`${measurementDate}T12:00:00`);

    if (
        Number.isNaN(birth.getTime()) ||
        Number.isNaN(measured.getTime()) ||
        measured < birth
    ) {
        return null;
    }

    let months =
        (measured.getFullYear() - birth.getFullYear()) * 12 +
        measured.getMonth() -
        birth.getMonth();

    if (measured.getDate() < birth.getDate()) months--;

    return Math.max(0, months);
}

function formatAge(months: number | null) {
    if (months === null) return "نامشخص";
    if (months === 0) return "کمتر از یک ماه";

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years === 0) return `${months} ماه`;
    if (remainingMonths === 0) return `${years} سال`;

    return `${years} سال و ${remainingMonths} ماه`;
}

export default function BabyGrowthPage() {
    const [entries, setEntries] = useState<GrowthEntry[]>([]);
    const [profile, setProfile] = useState<BabyProfile>({
        name: "",
        birthDate: "",
    });

    const [hydrated, setHydrated] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [showProfile, setShowProfile] = useState(false);

    const [babyName, setBabyName] = useState("");
    const [birthDate, setBirthDate] = useState("");

    const [measurementDate, setMeasurementDate] = useState(today());
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
    const [head, setHead] = useState("");
    const [note, setNote] = useState("");
    const [formError, setFormError] = useState("");

    useEffect(() => {
        try {
            const savedEntries = localStorage.getItem(STORAGE_KEY);
            const savedProfile = localStorage.getItem(PROFILE_KEY);

            if (savedEntries) {
                const parsed = JSON.parse(savedEntries);
                if (Array.isArray(parsed)) setEntries(parsed);
            }

            if (savedProfile) {
                const parsed = JSON.parse(savedProfile);
                setProfile(parsed);
                setBabyName(parsed.name || "");
                setBirthDate(parsed.birthDate || "");
            }
        } catch {
            console.error("Could not load baby growth data.");
        }

        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!hydrated) return;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    }, [entries, hydrated]);

    useEffect(() => {
        if (!hydrated) return;
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    }, [profile, hydrated]);

    const sortedEntries = useMemo(
        () =>
            [...entries].sort(
                (a, b) =>
                    new Date(a.date).getTime() - new Date(b.date).getTime()
            ),
        [entries]
    );

    const latestEntry = sortedEntries[sortedEntries.length - 1];
    const previousEntry =
        sortedEntries.length > 1
            ? sortedEntries[sortedEntries.length - 2]
            : null;

    const ageNow = calculateAgeMonths(profile.birthDate, today());

    const weightDifference =
        latestEntry && previousEntry
            ? latestEntry.weight - previousEntry.weight
            : null;

    const currentAge = latestEntry
        ? latestEntry.ageMonths
        : ageNow;

    const chartPoints = useMemo(() => {
        if (sortedEntries.length === 0) return [];

        const values = sortedEntries.map((entry) => entry.weight);
        const min = Math.min(...values);
        const max = Math.max(...values);
        const padding = Math.max((max - min) * 0.25, 0.2);

        const low = Math.max(0, min - padding);
        const high = max + padding;
        const range = high - low || 1;

        return sortedEntries.map((entry, index) => ({
            x:
                sortedEntries.length === 1
                    ? 50
                    : 45 + (index / (sortedEntries.length - 1)) * 550,
            y: 165 - ((entry.weight - low) / range) * 125,
            weight: entry.weight,
            date: entry.date,
        }));
    }, [sortedEntries]);

    const chartLine = chartPoints
        .map((point) => `${point.x},${point.y}`)
        .join(" ");

    const saveProfile = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (birthDate && birthDate > today()) {
            return;
        }

        setProfile({
            name: babyName.trim(),
            birthDate,
        });

        setShowProfile(false);
    };

    const resetForm = () => {
        setEditingId(null);
        setMeasurementDate(today());
        setWeight("");
        setHeight("");
        setHead("");
        setNote("");
        setFormError("");
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setFormError("");

        const parsedWeight = Number(weight);
        const parsedHeight = Number(height);
        const parsedHead = Number(head);

        if (
            !Number.isFinite(parsedWeight) ||
            parsedWeight <= 0 ||
            parsedWeight > 40
        ) {
            setFormError("لطفاً وزن معتبر را به کیلوگرام وارد کن.");
            return;
        }

        if (
            !Number.isFinite(parsedHeight) ||
            parsedHeight <= 0 ||
            parsedHeight > 150
        ) {
            setFormError("لطفاً قد معتبر را به سانتی‌متر وارد کن.");
            return;
        }

        if (
            !Number.isFinite(parsedHead) ||
            parsedHead <= 0 ||
            parsedHead > 70
        ) {
            setFormError("لطفاً اندازه معتبر دور سر را وارد کن.");
            return;
        }

        if (measurementDate > today()) {
            setFormError("تاریخ اندازه‌گیری نمی‌تواند در آینده باشد.");
            return;
        }

        if (
            profile.birthDate &&
            measurementDate < profile.birthDate
        ) {
            setFormError("تاریخ اندازه‌گیری نمی‌تواند قبل از تاریخ تولد باشد.");
            return;
        }

        const entry: GrowthEntry = {
            id: editingId || crypto.randomUUID(),
            date: measurementDate,
            weight: parsedWeight,
            height: parsedHeight,
            head: parsedHead,
            ageMonths: calculateAgeMonths(
                profile.birthDate,
                measurementDate
            ),
            note: note.trim(),
        };

        setEntries((previous) => {
            if (editingId) {
                return previous.map((item) =>
                    item.id === editingId ? entry : item
                );
            }

            return [...previous, entry];
        });

        resetForm();
    };

    const editEntry = (entry: GrowthEntry) => {
        setEditingId(entry.id);
        setMeasurementDate(entry.date);
        setWeight(String(entry.weight));
        setHeight(String(entry.height));
        setHead(String(entry.head));
        setNote(entry.note || "");

        document
            .getElementById("growth-form")
            ?.scrollIntoView({ behavior: "smooth" });
    };

    const deleteEntry = (id: string) => {
        const confirmed = window.confirm(
            "آیا از حذف این اندازه‌گیری مطمئن هستی؟"
        );

        if (!confirmed) return;

        setEntries((previous) =>
            previous.filter((entry) => entry.id !== id)
        );

        if (editingId === id) resetForm();
    };

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] pb-14 text-[#302B36]"
        >
            <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm text-[#62527A]">
                            <Baby size={18} />
                            <span>مراقبت از نوزاد</span>
                            <span className="text-[#AFA0C8]">/</span>
                            <span>پیگیری رشد</span>
                        </div>

                        <h1 className="text-2xl font-bold sm:text-3xl">
                            پیگیری رشد نوزاد
                        </h1>

                        <p className="mt-2 text-sm leading-7 text-[#817A87]">
                            تغییرات وزن، قد و اندازه دور سر نوزادت را ثبت کن و روند رشد او را دنبال کن.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowProfile(!showProfile)}
                        className="flex w-fit items-center gap-2 rounded-xl border border-[#E8E1EC] bg-white px-4 py-3 text-sm font-medium text-[#62527A] transition hover:bg-[#F7F3FA]"
                    >
                        <Baby size={18} />
                        {profile.name || "مشخصات نوزاد"}
                        <ChevronDown size={16} />
                    </button>
                </div>

                {/* Baby Profile */}
                {showProfile && (
                    <form
                        onSubmit={saveProfile}
                        className="mb-7 rounded-[24px] border border-[#E9E2EF] bg-white p-5 shadow-sm sm:p-7"
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="font-bold">مشخصات نوزاد</h2>
                            <button
                                type="button"
                                onClick={() => setShowProfile(false)}
                                className="rounded-lg p-2 text-[#99929F] hover:bg-[#F6F3F8]"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    نام نوزاد
                                </label>
                                <input
                                    value={babyName}
                                    onChange={(event) => setBabyName(event.target.value)}
                                    placeholder="نام نوزاد"
                                    className="w-full rounded-xl border border-[#E8E1EC] bg-[#FDFCFE] px-4 py-3 outline-none focus:border-[#62527A]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    تاریخ تولد
                                </label>
                                <input
                                    type="date"
                                    max={today()}
                                    value={birthDate}
                                    onChange={(event) => setBirthDate(event.target.value)}
                                    className="w-full rounded-xl border border-[#E8E1EC] bg-[#FDFCFE] px-4 py-3 outline-none focus:border-[#62527A]"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="mt-5 flex items-center gap-2 rounded-xl bg-[#62527A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#514365]"
                        >
                            <Save size={17} />
                            ذخیره مشخصات
                        </button>
                    </form>
                )}

                {/* Hero */}
                <section className="relative mb-7 overflow-hidden rounded-[30px] bg-gradient-to-l from-[#62527A] to-[#8A7AA1] p-6 text-white sm:p-9">
                    <div className="relative z-10 max-w-xl">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                            <Baby size={27} />
                        </div>

                        <p className="mb-2 text-sm text-white/75">
                            رشد سالم، قدم به قدم
                        </p>

                        <h2 className="text-2xl font-bold leading-relaxed sm:text-3xl">
                            {profile.name
                                ? `روند رشد ${profile.name} را دنبال کن`
                                : "هر اندازه‌گیری، یک قدم برای شناخت رشد نوزاد"}
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-white/80">
                            اندازه‌گیری‌های نوزاد را در تاریخ‌های مختلف ثبت کن تا بتوانی
                            تغییرات او را بهتر بررسی کنی و هنگام مراجعه به داکتر، اطلاعات
                            منظم در اختیار داشته باشی.
                        </p>

                        <div className="mt-5 flex flex-wrap gap-3">
                            <a
                                href="#growth-form"
                                className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#62527A] transition hover:bg-[#F2EDF6]"
                            >
                                ثبت اندازه‌گیری جدید
                            </a>

                            <a
                                href="#growth-history"
                                className="rounded-xl border border-white/40 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                            >
                                مشاهده تاریخچه
                            </a>
                        </div>
                    </div>

                    <div className="pointer-events-none absolute -left-10 -top-14 h-64 w-64 rounded-full border-[35px] border-white/5" />
                    <div className="pointer-events-none absolute -bottom-24 left-44 h-64 w-64 rounded-full bg-white/5" />
                </section>

                {/* Summary Cards */}
                <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <SummaryCard
                        icon={<Scale size={21} />}
                        title="آخرین وزن"
                        value={latestEntry ? String(latestEntry.weight) : "--"}
                        unit="کیلوگرام"
                        color="purple"
                    />

                    <SummaryCard
                        icon={<Ruler size={21} />}
                        title="آخرین قد"
                        value={latestEntry ? String(latestEntry.height) : "--"}
                        unit="سانتی‌متر"
                        color="green"
                    />

                    <SummaryCard
                        icon={<Activity size={21} />}
                        title="دور سر"
                        value={latestEntry ? String(latestEntry.head) : "--"}
                        unit="سانتی‌متر"
                        color="pink"
                    />

                    <SummaryCard
                        icon={<CalendarDays size={21} />}
                        title="سن نوزاد"
                        value={formatAge(currentAge)}
                        unit="بر اساس تاریخ تولد"
                        color="orange"
                    />
                </section>

                {/* Weight difference */}
                {weightDifference !== null && (
                    <div className="mb-7 flex items-start gap-3 rounded-2xl border border-[#E4EDE6] bg-[#F1F6F2] p-4">
                        <div className="rounded-xl bg-white p-2 text-[#6E967C]">
                            <TrendingUp size={21} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-[#536F5A]">
                                تفاوت وزن با اندازه‌گیری قبلی
                            </p>
                            <p className="mt-1 text-sm leading-6 text-[#6F8173]">
                                {weightDifference > 0
                                    ? `${weightDifference.toFixed(2)} کیلوگرام افزایش وزن ثبت شده است.`
                                    : weightDifference < 0
                                        ? `${Math.abs(weightDifference).toFixed(2)} کیلوگرام کاهش وزن ثبت شده است.`
                                        : "وزن ثبت‌شده نسبت به اندازه‌گیری قبلی تغییر نکرده است."}
                            </p>
                            <p className="mt-1 text-xs text-[#8B9A8D]">
                                این تفاوت به‌تنهایی نشان‌دهنده سالم یا ناسالم بودن رشد نیست.
                            </p>
                        </div>
                    </div>
                )}

                {/* Form and Chart */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

                    {/* Measurement Form */}
                    <section
                        id="growth-form"
                        className="rounded-[28px] border border-[#E9E2EF] bg-white p-5 shadow-sm sm:p-7"
                    >
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <p className="mb-1 text-sm text-[#9A91A4]">
                                    ثبت اطلاعات جدید
                                </p>
                                <h2 className="text-xl font-bold">
                                    اندازه‌گیری رشد
                                </h2>
                            </div>

                            <div className="rounded-2xl bg-[#F0EBF5] p-3 text-[#62527A]">
                                <ClipboardList size={24} />
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    تاریخ اندازه‌گیری
                                </label>
                                <input
                                    type="date"
                                    required
                                    max={today()}
                                    min={profile.birthDate || undefined}
                                    value={measurementDate}
                                    onChange={(event) =>
                                        setMeasurementDate(event.target.value)
                                    }
                                    className="w-full rounded-xl border border-[#E8E1EC] bg-[#FDFCFE] px-4 py-3 outline-none focus:border-[#62527A]"
                                />

                                {profile.birthDate && (
                                    <p className="mt-2 text-xs text-[#99929F]">
                                        سن نوزاد در این تاریخ:{" "}
                                        {formatAge(
                                            calculateAgeMonths(
                                                profile.birthDate,
                                                measurementDate
                                            )
                                        )}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                                    <Scale size={17} className="text-[#62527A]" />
                                    وزن نوزاد (کیلوگرام)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0.1"
                                    max="40"
                                    required
                                    value={weight}
                                    onChange={(event) => setWeight(event.target.value)}
                                    placeholder="مثلاً ۳.۵۰"
                                    className="w-full rounded-xl border border-[#E8E1EC] bg-[#FDFCFE] px-4 py-3 outline-none focus:border-[#62527A]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                                    <Ruler size={17} className="text-[#6E967C]" />
                                    قد نوزاد (سانتی‌متر)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="1"
                                    max="150"
                                    required
                                    value={height}
                                    onChange={(event) => setHeight(event.target.value)}
                                    placeholder="مثلاً ۵۰"
                                    className="w-full rounded-xl border border-[#E8E1EC] bg-[#FDFCFE] px-4 py-3 outline-none focus:border-[#62527A]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                                    <Activity size={17} className="text-[#B77C9B]" />
                                    اندازه دور سر (سانتی‌متر)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="1"
                                    max="70"
                                    required
                                    value={head}
                                    onChange={(event) => setHead(event.target.value)}
                                    placeholder="مثلاً ۳۵"
                                    className="w-full rounded-xl border border-[#E8E1EC] bg-[#FDFCFE] px-4 py-3 outline-none focus:border-[#62527A]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    یادداشت (اختیاری)
                                </label>
                                <textarea
                                    rows={3}
                                    value={note}
                                    onChange={(event) => setNote(event.target.value)}
                                    placeholder="یادداشت درباره اندازه‌گیری یا مراجعه به داکتر..."
                                    className="w-full resize-none rounded-xl border border-[#E8E1EC] bg-[#FDFCFE] px-4 py-3 text-sm outline-none focus:border-[#62527A]"
                                />
                            </div>

                            {formError && (
                                <p className="rounded-xl bg-red-50 p-3 text-sm leading-6 text-red-600">
                                    {formError}
                                </p>
                            )}

                            <div className="flex flex-wrap gap-2 pt-2">
                                <button
                                    type="submit"
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#62527A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#514365]"
                                >
                                    {editingId ? <Save size={18} /> : <Plus size={18} />}
                                    {editingId ? "ذخیره تغییرات" : "ثبت اندازه‌گیری"}
                                </button>

                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="rounded-xl border border-[#E8E1EC] px-4 py-3 text-sm text-[#77717D] hover:bg-[#FBF9F6]"
                                    >
                                        لغو ویرایش
                                    </button>
                                )}
                            </div>
                        </form>
                    </section>

                    {/* Weight Chart */}
                    <section className="rounded-[28px] border border-[#E9E2EF] bg-white p-5 shadow-sm sm:p-7">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <p className="mb-1 text-sm text-[#9A91A4]">
                                    بررسی تغییرات
                                </p>
                                <h2 className="text-xl font-bold">
                                    نمودار تغییرات وزن
                                </h2>
                            </div>

                            <div className="rounded-2xl bg-[#EAF1EC] p-3 text-[#6E967C]">
                                <ChartLine size={24} />
                            </div>
                        </div>

                        {sortedEntries.length === 0 ? (
                            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl bg-[#FBF9F6] p-6 text-center">
                                <div className="mb-4 rounded-2xl bg-white p-4 text-[#AFA0C8]">
                                    <ChartLine size={30} />
                                </div>
                                <h3 className="font-semibold">
                                    هنوز نموداری وجود ندارد
                                </h3>
                                <p className="mt-2 max-w-xs text-sm leading-7 text-[#99929F]">
                                    پس از ثبت اندازه‌گیری‌ها، تغییرات وزن نوزاد در این قسمت نمایش داده می‌شود.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="rounded-2xl bg-[#FBF9F6] p-3 sm:p-4">
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-xs text-[#817A87]">
                                            وزن به کیلوگرام
                                        </span>
                                        <span className="rounded-lg bg-white px-3 py-1 text-xs text-[#62527A]">
                                            {sortedEntries.length} اندازه‌گیری
                                        </span>
                                    </div>

                                    <svg
                                        viewBox="0 0 650 205"
                                        className="h-auto w-full overflow-visible"
                                        role="img"
                                        aria-label="نمودار تغییرات وزن نوزاد بر اساس اندازه‌گیری‌های ثبت‌شده"
                                    >
                                        {[40, 80, 120, 160].map((y) => (
                                            <line
                                                key={y}
                                                x1="35"
                                                y1={y}
                                                x2="615"
                                                y2={y}
                                                stroke="#E8E1EC"
                                                strokeDasharray="5 5"
                                            />
                                        ))}

                                        {chartPoints.length > 1 && (
                                            <polyline
                                                points={chartLine}
                                                fill="none"
                                                stroke="#62527A"
                                                strokeWidth="4"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        )}

                                        {chartPoints.map((point, index) => (
                                            <g key={`${point.date}-${index}`}>
                                                <circle
                                                    cx={point.x}
                                                    cy={point.y}
                                                    r="6"
                                                    fill="#9EB7A5"
                                                    stroke="#FFFFFF"
                                                    strokeWidth="3"
                                                />
                                                <text
                                                    x={point.x}
                                                    y={Math.max(15, point.y - 13)}
                                                    textAnchor="middle"
                                                    fill="#62527A"
                                                    fontSize="12"
                                                    fontWeight="600"
                                                >
                                                    {point.weight}
                                                </text>
                                            </g>
                                        ))}
                                    </svg>

                                    <div className="mt-2 flex items-center justify-center gap-2 text-xs text-[#99929F]">
                                        <span className="h-2 w-2 rounded-full bg-[#9EB7A5]" />
                                        وزن‌های ثبت‌شده
                                    </div>
                                </div>

                                <p className="mt-4 text-xs leading-6 text-[#99929F]">
                                    این نمودار تنها تغییرات اندازه‌گیری‌های واردشده را نشان می‌دهد
                                    و نمودار معیار رشد صحی نیست.
                                </p>
                            </>
                        )}

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <div className="rounded-2xl border border-[#EEEAF1] p-4">
                                <p className="text-xs text-[#99929F]">
                                    اولین اندازه‌گیری
                                </p>
                                <p className="mt-2 text-sm font-semibold">
                                    {sortedEntries[0]
                                        ? `${sortedEntries[0].weight} کیلوگرام`
                                        : "--"}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#EEEAF1] p-4">
                                <p className="text-xs text-[#99929F]">
                                    آخرین اندازه‌گیری
                                </p>
                                <p className="mt-2 text-sm font-semibold">
                                    {latestEntry
                                        ? `${latestEntry.weight} کیلوگرام`
                                        : "--"}
                                </p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* History */}
                <section
                    id="growth-history"
                    className="mt-7 rounded-[28px] border border-[#E9E2EF] bg-white p-5 shadow-sm sm:p-7"
                >
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <p className="mb-1 text-sm text-[#9A91A4]">
                                اندازه‌گیری‌های قبلی
                            </p>
                            <h2 className="text-xl font-bold">
                                تاریخچه رشد نوزاد
                            </h2>
                        </div>

                        <div className="rounded-2xl bg-[#F0EBF5] p-3 text-[#62527A]">
                            <HistoryIcon />
                        </div>
                    </div>

                    {!hydrated ? (
                        <p className="py-8 text-center text-sm text-[#99929F]">
                            در حال بارگذاری اطلاعات...
                        </p>
                    ) : sortedEntries.length === 0 ? (
                        <div className="rounded-2xl bg-[#FBF9F6] px-5 py-10 text-center">
                            <Baby size={30} className="mx-auto mb-3 text-[#AFA0C8]" />
                            <p className="text-sm leading-7 text-[#99929F]">
                                هنوز اندازه‌گیری‌ای ثبت نشده است. اولین اندازه‌گیری نوزادت را ثبت کن.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {[...sortedEntries].reverse().map((entry) => (
                                <div
                                    key={entry.id}
                                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F0EDF2] p-4 sm:flex-row sm:items-center"
                                >
                                    <div>
                                        <p className="font-semibold">
                                            {formatDate(entry.date)}
                                        </p>

                                        <p className="mt-1 text-xs text-[#99929F]">
                                            سن نوزاد: {formatAge(entry.ageMonths)}
                                        </p>

                                        {entry.note && (
                                            <p className="mt-2 text-xs leading-6 text-[#817A87]">
                                                یادداشت: {entry.note}
                                            </p>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-3 gap-2 sm:min-w-[300px]">
                                        <MeasurementValue
                                            label="وزن"
                                            value={`${entry.weight}`}
                                            unit="کیلوگرام"
                                        />
                                        <MeasurementValue
                                            label="قد"
                                            value={`${entry.height}`}
                                            unit="سانتی‌متر"
                                        />
                                        <MeasurementValue
                                            label="دور سر"
                                            value={`${entry.head}`}
                                            unit="سانتی‌متر"
                                        />
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => editEntry(entry)}
                                            aria-label="ویرایش اندازه‌گیری"
                                            className="rounded-xl border border-[#E8E1EC] p-2.5 text-[#62527A] transition hover:bg-[#F3EFF7]"
                                        >
                                            <Pencil size={17} />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => deleteEntry(entry.id)}
                                            aria-label="حذف اندازه‌گیری"
                                            className="rounded-xl border border-[#F0E4E4] p-2.5 text-[#B77C7C] transition hover:bg-red-50"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Health information */}
                <section className="mt-7 grid gap-4 md:grid-cols-2">
                    <div className="rounded-[24px] border border-[#DDE8DF] bg-[#F1F6F2] p-5">
                        <div className="mb-3 flex items-center gap-2 text-[#64866D]">
                            <Heart size={21} />
                            <h3 className="font-bold">نکته‌های مهم درباره رشد</h3>
                        </div>

                        <ul className="space-y-2 text-sm leading-7 text-[#586D5D]">
                            <li>• وزن نوزاد را با ترازوی مناسب و در شرایط یکسان اندازه بگیر.</li>
                            <li>• اندازه‌گیری قد و دور سر بهتر است توسط کارمند صحی آموزش‌دیده انجام شود.</li>
                            <li>• اندازه‌گیری‌ها را در هر مراجعه صحی ثبت و با داکتر یا قابله شریک کن.</li>
                            <li>• رشد نوزاد را در طول زمان بررسی کن، نه تنها با یک عدد.</li>
                        </ul>
                    </div>

                    <div className="rounded-[24px] border border-[#E8DDE8] bg-[#F8F2F8] p-5">
                        <div className="mb-3 flex items-center gap-2 text-[#8A6688]">
                            <CircleHelp size={21} />
                            <h3 className="font-bold">چه زمانی به داکتر مراجعه کنیم؟</h3>
                        </div>

                        <p className="text-sm leading-7 text-[#796A79]">
                            اگر نوزاد وزن نمی‌گیرد، وزنش کاهش می‌یابد، خوب شیر نمی‌خورد،
                            بسیار بی‌حال است یا درباره رشد او نگرانی داری، با داکتر یا
                            قابله مشوره کن. در صورت مشکل تنفس، بی‌حالی شدید یا ناتوانی
                            در شیر خوردن، فوراً کمک صحی بگیر.
                        </p>
                    </div>
                </section>

                {/* Disclaimer */}
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E9E2EF] bg-white p-4">
                    <Info size={20} className="mt-0.5 shrink-0 text-[#62527A]" />
                    <p className="text-xs leading-7 text-[#817A87]">
                        این ابزار برای ثبت اطلاعات و پیگیری شخصی است، نه تشخیص وضعیت رشد.
                        ارزیابی رشد باید با درنظرگرفتن سن، جنس نوزاد، سن بارداری هنگام تولد
                        و نمودارهای معیار رشد سازمان صحی جهانی توسط کارمند صحی انجام شود.
                        برای نوزادان نارس، نمودار و روش ارزیابی متفاوت است.
                    </p>
                </div>

                <p className="mt-6 text-center text-xs leading-6 text-[#A49CA8]">
                    اطلاعات این صفحه فعلاً در همین مرورگر ذخیره می‌شود و هنوز به حساب
                    کاربری Supabase وصل نیست.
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

            <div className="flex flex-wrap items-end gap-2">
                <span className="text-2xl font-bold text-[#302B36]">
                    {value}
                </span>
                <span className="mb-1 text-xs text-[#99929F]">{unit}</span>
            </div>
        </div>
    );
}

function MeasurementValue({
    label,
    value,
    unit,
}: {
    label: string;
    value: string;
    unit: string;
}) {
    return (
        <div className="rounded-xl bg-[#FBF9F6] px-2 py-3 text-center">
            <p className="text-xs text-[#99929F]">{label}</p>
            <p className="mt-1 text-sm font-bold text-[#62527A]">{value}</p>
            <p className="mt-1 text-[10px] text-[#99929F]">{unit}</p>
        </div>
    );
}

function HistoryIcon() {
    return <ClipboardList size={23} />;
}
