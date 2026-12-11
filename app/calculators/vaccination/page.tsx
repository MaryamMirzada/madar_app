
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
    Baby,
    Syringe,
    CalendarDays,
    CheckCircle2,
    Clock3,
    AlertCircle,
    ChevronDown,
    ChevronUp,
    ShieldCheck,
    BookOpen,
    Plus,
    Trash2,
    Pencil,
    Save,
    X,
    Info,
    ClipboardList,
    Heart,
} from "lucide-react";

type VaccineDose = {
    id: string;
    name: string;
    abbreviation: string;
    description: string;
    ageLabel: string;
    dueDays: number;
    note?: string;
};

type VaccineRecord = {
    id: string;
    date: string;
    note: string;
};

type VaccineRecords = Record<string, VaccineRecord>;

type ChildProfile = {
    name: string;
    birthDate: string;
};

const STORAGE_KEY = "madar-vaccination-records";
const PROFILE_KEY = "madar-vaccination-child-profile";

const vaccineSchedule: VaccineDose[] = [
    {
        id: "hepb-0",
        name: "هپاتیت B",
        abbreviation: "HepB",
        description: "محافظت در برابر بیماری هپاتیت B",
        ageLabel: "در ۲۴ ساعت نخست تولد",
        dueDays: 0,
        note: "بهتر است در ۲۴ ساعت نخست پس از تولد تطبیق شود.",
    },
    {
        id: "bcg",
        name: "ب.ث.ژ",
        abbreviation: "BCG",
        description: "محافظت در برابر شکل‌های شدید بیماری سل",
        ageLabel: "هنگام تولد",
        dueDays: 0,
        note: "در برنامه ملی برای نوزادان در نظر گرفته شده است.",
    },
    {
        id: "opv-0",
        name: "پولیو خوراکی صفر",
        abbreviation: "OPV 0",
        description: "محافظت در برابر بیماری فلج اطفال",
        ageLabel: "تا ۱۴ روز پس از تولد",
        dueDays: 0,
        note: "این دوز باید در ۱۴ روز نخست پس از تولد دریافت شود.",
    },

    {
        id: "opv-1",
        name: "پولیو خوراکی اول",
        abbreviation: "OPV 1",
        description: "محافظت در برابر فلج اطفال",
        ageLabel: "۶ هفتگی",
        dueDays: 42,
    },
    {
        id: "penta-1",
        name: "پنج‌گانه اول",
        abbreviation: "Penta 1",
        description: "محافظت در برابر پنج بیماری: دیفتری، سیاه‌سرفه، تیتانوس، هپاتیت B و Hib",
        ageLabel: "۶ هفتگی",
        dueDays: 42,
    },
    {
        id: "pcv-1",
        name: "پنوموکوک اول",
        abbreviation: "PCV 1",
        description: "محافظت در برابر برخی عفونت‌های ناشی از باکتری پنوموکوک",
        ageLabel: "۶ هفتگی",
        dueDays: 42,
    },
    {
        id: "rota-1",
        name: "روتاویروس اول",
        abbreviation: "Rota 1",
        description: "محافظت در برابر اسهال شدید ناشی از روتاویروس",
        ageLabel: "۶ هفتگی",
        dueDays: 42,
    },

    {
        id: "opv-2",
        name: "پولیو خوراکی دوم",
        abbreviation: "OPV 2",
        description: "دوز دوم واکسین پولیو",
        ageLabel: "۱۰ هفتگی",
        dueDays: 70,
    },
    {
        id: "penta-2",
        name: "پنج‌گانه دوم",
        abbreviation: "Penta 2",
        description: "دوز دوم واکسین پنج‌گانه",
        ageLabel: "۱۰ هفتگی",
        dueDays: 70,
    },
    {
        id: "pcv-2",
        name: "پنوموکوک دوم",
        abbreviation: "PCV 2",
        description: "دوز دوم واکسین پنوموکوک",
        ageLabel: "۱۰ هفتگی",
        dueDays: 70,
    },
    {
        id: "rota-2",
        name: "روتاویروس دوم",
        abbreviation: "Rota 2",
        description: "دوز دوم واکسین روتاویروس",
        ageLabel: "۱۰ هفتگی",
        dueDays: 70,
    },

    {
        id: "opv-3",
        name: "پولیو خوراکی سوم",
        abbreviation: "OPV 3",
        description: "دوز سوم واکسین پولیو",
        ageLabel: "۱۴ هفتگی",
        dueDays: 98,
    },
    {
        id: "penta-3",
        name: "پنج‌گانه سوم",
        abbreviation: "Penta 3",
        description: "دوز سوم واکسین پنج‌گانه",
        ageLabel: "۱۴ هفتگی",
        dueDays: 98,
    },
    {
        id: "pcv-3",
        name: "پنوموکوک سوم",
        abbreviation: "PCV 3",
        description: "دوز سوم واکسین پنوموکوک",
        ageLabel: "۱۴ هفتگی",
        dueDays: 98,
    },
    {
        id: "ipv-1",
        name: "پولیو تزریقی اول",
        abbreviation: "IPV 1",
        description: "دوز اول واکسین غیرفعال پولیو",
        ageLabel: "۱۴ هفتگی",
        dueDays: 98,
    },

    {
        id: "opv-4",
        name: "پولیو خوراکی چهارم",
        abbreviation: "OPV 4",
        description: "دوز بعدی واکسین پولیو",
        ageLabel: "از ۹ ماهگی",
        dueDays: 274,
    },
    {
        id: "ipv-2",
        name: "پولیو تزریقی دوم",
        abbreviation: "IPV 2",
        description: "دوز دوم واکسین غیرفعال پولیو",
        ageLabel: "از ۹ ماهگی",
        dueDays: 274,
    },
    {
        id: "measles-1",
        name: "سرخکان اول",
        abbreviation: "MCV 1",
        description: "محافظت در برابر بیماری سرخکان",
        ageLabel: "از ۹ ماهگی",
        dueDays: 274,
    },

    {
        id: "measles-2",
        name: "سرخکان دوم",
        abbreviation: "MCV 2",
        description: "دوز دوم واکسین سرخکان",
        ageLabel: "۱۸ ماهگی",
        dueDays: 548,
    },
];

const milestones = [
    { days: 0, title: "هنگام تولد", subtitle: "واکسن‌های نوزادی" },
    { days: 42, title: "۶ هفتگی", subtitle: "نوبت اول" },
    { days: 70, title: "۱۰ هفتگی", subtitle: "نوبت دوم" },
    { days: 98, title: "۱۴ هفتگی", subtitle: "نوبت سوم" },
    { days: 274, title: "۹ ماهگی", subtitle: "نوبت چهارم" },
    { days: 548, title: "۱۸ ماهگی", subtitle: "نوبت پنجم" },
];

function addDays(date: string, days: number) {
    const result = new Date(`${date}T12:00:00`);
    result.setDate(result.getDate() + days);

    const year = result.getFullYear();
    const month = String(result.getMonth() + 1).padStart(2, "0");
    const day = String(result.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatDate(date: string) {
    return new Date(`${date}T12:00:00`).toLocaleDateString("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function getAgeDays(birthDate: string, date: string) {
    const birth = new Date(`${birthDate}T12:00:00`);
    const target = new Date(`${date}T12:00:00`);

    return Math.floor(
        (target.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24)
    );
}

function getAgeText(days: number) {
    if (days < 0) return "قبل از تولد";

    if (days < 30) {
        return `${days} روز`;
    }

    const months = Math.floor(days / 30.4375);
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years > 0) {
        return remainingMonths > 0
            ? `${years} سال و ${remainingMonths} ماه`
            : `${years} سال`;
    }

    return `${months} ماه`;
}

function getStatus(
    dose: VaccineDose,
    birthDate: string,
    records: VaccineRecords
) {
    if (records[dose.id]) return "done";

    const dueDate = addDays(birthDate, dose.dueDays);

    if (today() < dueDate) return "upcoming";

    return "pending";
}

function today() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export default function VaccinationPage() {
    const [profile, setProfile] = useState<ChildProfile>({
        name: "",
        birthDate: "",
    });

    const [records, setRecords] = useState<VaccineRecords>({});
    const [hydrated, setHydrated] = useState(false);

    const [showProfile, setShowProfile] = useState(false);
    const [childName, setChildName] = useState("");
    const [birthDate, setBirthDate] = useState("");

    const [expandedGroups, setExpandedGroups] = useState<number[]>([0]);
    const [selectedGroup, setSelectedGroup] = useState<number | "all">("all");

    const [editingDose, setEditingDose] = useState<VaccineDose | null>(null);
    const [recordDate, setRecordDate] = useState(today());
    const [recordNote, setRecordNote] = useState("");
    const [recordError, setRecordError] = useState("");

    useEffect(() => {
        try {
            const savedProfile = localStorage.getItem(PROFILE_KEY);
            const savedRecords = localStorage.getItem(STORAGE_KEY);

            if (savedProfile) {
                const parsed = JSON.parse(savedProfile);
                setProfile(parsed);
                setChildName(parsed.name || "");
                setBirthDate(parsed.birthDate || "");
            }

            if (savedRecords) {
                setRecords(JSON.parse(savedRecords));
            }
        } catch {
            console.error("Could not load vaccination data.");
        }

        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!hydrated) return;
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    }, [profile, hydrated]);

    useEffect(() => {
        if (!hydrated) return;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    }, [records, hydrated]);

    const groups = useMemo(() => {
        return milestones.map((milestone, index) => ({
            ...milestone,
            index,
            doses: vaccineSchedule.filter(
                (dose) => dose.dueDays === milestone.days
            ),
        }));
    }, []);

    const totalDone = vaccineSchedule.filter(
        (dose) => records[dose.id]
    ).length;

    const totalVaccines = vaccineSchedule.length;

    const progress = Math.round((totalDone / totalVaccines) * 100);

    const nextDose = profile.birthDate
        ? vaccineSchedule.find(
            (dose) =>
                !records[dose.id] &&
                addDays(profile.birthDate, dose.dueDays) >= today()
        )
        : null;

    const overdueCount = profile.birthDate
        ? vaccineSchedule.filter(
            (dose) =>
                getStatus(dose, profile.birthDate, records) === "pending"
        ).length
        : 0;

    const saveProfile = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!birthDate) return;

        if (birthDate > today()) return;

        setProfile({
            name: childName.trim(),
            birthDate,
        });

        setShowProfile(false);
    };

    const openRecordForm = (dose: VaccineDose) => {
        setEditingDose(dose);
        setRecordDate(today());
        setRecordNote("");
        setRecordError("");
    };

    const saveRecord = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!editingDose) return;

        if (!recordDate) {
            setRecordError("لطفاً تاریخ تطبیق واکسین را انتخاب کن.");
            return;
        }

        if (recordDate > today()) {
            setRecordError("تاریخ تطبیق نمی‌تواند در آینده باشد.");
            return;
        }

        if (
            profile.birthDate &&
            recordDate < profile.birthDate
        ) {
            setRecordError("تاریخ تطبیق نمی‌تواند قبل از تولد طفل باشد.");
            return;
        }

        setRecords((previous) => ({
            ...previous,
            [editingDose.id]: {
                id: editingDose.id,
                date: recordDate,
                note: recordNote.trim(),
            },
        }));

        setEditingDose(null);
    };

    const removeRecord = (doseId: string) => {
        const confirmed = window.confirm(
            "آیا می‌خواهی ثبت این واکسین حذف شود؟"
        );

        if (!confirmed) return;

        setRecords((previous) => {
            const updated = { ...previous };
            delete updated[doseId];
            return updated;
        });
    };

    const toggleGroup = (index: number) => {
        setExpandedGroups((previous) =>
            previous.includes(index)
                ? previous.filter((item) => item !== index)
                : [...previous, index]
        );
    };

    const visibleGroups =
        selectedGroup === "all"
            ? groups
            : groups.filter((group) => group.index === selectedGroup);

    const ageDays = profile.birthDate
        ? getAgeDays(profile.birthDate, today())
        : null;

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
                            <span>کتابچه واکسین</span>
                        </div>

                        <h1 className="text-2xl font-bold sm:text-3xl">
                            تقویم واکسیناسیون طفل
                        </h1>

                        <p className="mt-2 text-sm leading-7 text-[#817A87]">
                            واکسین‌های طفل خود را مطابق برنامه واکسیناسیون افغانستان ثبت و دنبال کن.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowProfile(!showProfile)}
                        className="flex w-fit items-center gap-2 rounded-xl border border-[#E8E1EC] bg-white px-4 py-3 text-sm font-medium text-[#62527A] hover:bg-[#F7F3FA]"
                    >
                        <Baby size={18} />
                        {profile.name || "مشخصات طفل"}
                        <ChevronDown size={16} />
                    </button>
                </div>

                {/* Profile Form */}
                {showProfile && (
                    <form
                        onSubmit={saveProfile}
                        className="mb-7 rounded-[24px] border border-[#E9E2EF] bg-white p-5 shadow-sm sm:p-7"
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="font-bold">مشخصات طفل</h2>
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
                                    نام طفل
                                </label>
                                <input
                                    value={childName}
                                    onChange={(event) => setChildName(event.target.value)}
                                    placeholder="نام طفل"
                                    className="w-full rounded-xl border border-[#E8E1EC] bg-[#FDFCFE] px-4 py-3 outline-none focus:border-[#62527A]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    تاریخ تولد
                                </label>
                                <input
                                    type="date"
                                    required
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
                            ذخیره مشخصات طفل
                        </button>
                    </form>
                )}

                {/* Hero */}
                <section className="relative mb-7 overflow-hidden rounded-[30px] bg-gradient-to-l from-[#62527A] to-[#89799E] p-6 text-white sm:p-9">
                    <div className="relative z-10 max-w-xl">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                            <ShieldCheck size={27} />
                        </div>

                        <p className="mb-2 text-sm text-white/75">
                            کتابچه دیجیتالی واکسین
                        </p>

                        <h2 className="text-2xl font-bold leading-relaxed sm:text-3xl">
                            {profile.name
                                ? `کتابچه واکسین ${profile.name}`
                                : "واکسین‌های طفل را به‌موقع دنبال کن"}
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-white/80">
                            تاریخ تولد طفل را ثبت کن تا تاریخ‌های پیشنهادی واکسین‌ها محاسبه
                            شود. پس از تطبیق هر واکسین، تاریخ آن را در کتابچه ثبت کن.
                        </p>

                        {!profile.birthDate && (
                            <button
                                type="button"
                                onClick={() => setShowProfile(true)}
                                className="mt-5 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#62527A] hover:bg-[#F2EDF6]"
                            >
                                ثبت مشخصات طفل
                            </button>
                        )}
                    </div>

                    <div className="pointer-events-none absolute -left-10 -top-14 h-64 w-64 rounded-full border-[35px] border-white/5" />
                    <div className="pointer-events-none absolute -bottom-24 left-44 h-64 w-64 rounded-full bg-white/5" />
                </section>

                {/* No profile notice */}
                {!profile.birthDate && (
                    <div className="mb-7 flex items-start gap-3 rounded-2xl border border-[#E8DDBE] bg-[#FBF6E9] p-4">
                        <Info size={21} className="mt-0.5 shrink-0 text-[#A8884E]" />
                        <p className="text-sm leading-7 text-[#806E4C]">
                            برای محاسبه تاریخ واکسین‌ها، نخست تاریخ تولد طفل را از قسمت
                            مشخصات ثبت کن.
                        </p>
                    </div>
                )}

                {/* Summary */}
                <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <SummaryCard
                        icon={<Syringe size={21} />}
                        title="تعداد واکسین‌ها"
                        value={String(totalVaccines)}
                        unit="دوز در کتابچه"
                        color="purple"
                    />

                    <SummaryCard
                        icon={<CheckCircle2 size={21} />}
                        title="واکسین‌های ثبت‌شده"
                        value={String(totalDone)}
                        unit="دوز تکمیل‌شده"
                        color="green"
                    />

                    <SummaryCard
                        icon={<Clock3 size={21} />}
                        title="واکسین‌های باقی‌مانده"
                        value={String(
                            totalVaccines - totalDone
                        )}
                        unit="دوز ثبت‌نشده"
                        color="orange"
                    />

                    <SummaryCard
                        icon={<CalendarDays size={21} />}
                        title="سن طفل"
                        value={ageDays !== null ? getAgeText(ageDays) : "--"}
                        unit="بر اساس تاریخ تولد"
                        color="pink"
                    />
                </section>

                {/* Progress */}
                <section className="mb-7 rounded-[26px] border border-[#E9E2EF] bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                            <h2 className="font-bold">پیشرفت واکسیناسیون</h2>
                            <p className="mt-1 text-xs text-[#99929F]">
                                تعداد واکسین‌هایی که تاریخ تطبیق آن‌ها ثبت شده است
                            </p>
                        </div>

                        <span className="text-2xl font-bold text-[#62527A]">
                            {progress}٪
                        </span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-[#F0EDF2]">
                        <div
                            className="h-full rounded-full bg-[#9EB7A5] transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <div className="mt-3 flex justify-between text-xs text-[#99929F]">
                        <span>{totalDone} دوز ثبت‌شده</span>
                        <span>{totalVaccines - totalDone} دوز باقی‌مانده</span>
                    </div>
                </section>

                {/* Next Vaccine */}
                {profile.birthDate && nextDose && (
                    <section className="mb-7 rounded-[24px] border border-[#E4DDEF] bg-[#F4F0F7] p-5">
                        <div className="flex items-start gap-3">
                            <div className="rounded-xl bg-white p-3 text-[#62527A]">
                                <CalendarDays size={22} />
                            </div>

                            <div className="flex-1">
                                <p className="text-xs font-medium text-[#89799E]">
                                    واکسین بعدی ثبت‌نشده
                                </p>

                                <h3 className="mt-1 font-bold text-[#514365]">
                                    {nextDose.name} ({nextDose.abbreviation})
                                </h3>

                                <p className="mt-1 text-sm text-[#817A87]">
                                    {nextDose.ageLabel}
                                </p>

                                <p className="mt-2 text-xs text-[#817A87]">
                                    تاریخ پیشنهادی:{" "}
                                    {formatDate(addDays(profile.birthDate, nextDose.dueDays))}
                                </p>

                                {overdueCount > 0 && (
                                    <p className="mt-2 text-xs leading-6 text-[#9A7150]">
                                        {overdueCount} دوز تاریخ پیشنهادی آن گذشته و هنوز ثبت نشده است.
                                        برای برنامه جبرانی به مرکز صحی مراجعه کن.
                                    </p>
                                )}
                            </div>
                        </div>
                    </section>
                )}

                {/* Schedule Filter */}
                <section className="mb-5">
                    <div className="mb-4">
                        <p className="text-sm text-[#9A91A4]">
                            برنامه ملی واکسیناسیون طفل
                        </p>
                        <h2 className="mt-1 text-xl font-bold">
                            کتابچه واکسین
                        </h2>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2">
                        <button
                            type="button"
                            onClick={() => setSelectedGroup("all")}
                            className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium ${selectedGroup === "all"
                                    ? "bg-[#62527A] text-white"
                                    : "border border-[#E8E1EC] bg-white text-[#77717D]"
                                }`}
                        >
                            همه نوبت‌ها
                        </button>

                        {groups.map((group) => (
                            <button
                                type="button"
                                key={group.index}
                                onClick={() => setSelectedGroup(group.index)}
                                className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium ${selectedGroup === group.index
                                        ? "bg-[#62527A] text-white"
                                        : "border border-[#E8E1EC] bg-white text-[#77717D]"
                                    }`}
                            >
                                {group.title}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Vaccine Groups */}
                <section className="space-y-4">
                    {visibleGroups.map((group) => {
                        const completed = group.doses.filter(
                            (dose) => records[dose.id]
                        ).length;

                        const isExpanded = expandedGroups.includes(group.index);

                        return (
                            <div
                                key={group.index}
                                className="overflow-hidden rounded-[24px] border border-[#E9E2EF] bg-white shadow-sm"
                            >
                                <button
                                    type="button"
                                    onClick={() => toggleGroup(group.index)}
                                    className="flex w-full items-center justify-between gap-3 p-5 text-right transition hover:bg-[#FDFCFE] sm:p-6"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F0EBF5] text-[#62527A]">
                                            {group.index === 0 ? (
                                                <Baby size={23} />
                                            ) : (
                                                <Syringe size={23} />
                                            )}
                                        </div>

                                        <div>
                                            <h3 className="font-bold">{group.title}</h3>
                                            <p className="mt-1 text-xs text-[#99929F]">
                                                {group.subtitle} · {group.doses.length} واکسین
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-[#817A87]">
                                            {completed}/{group.doses.length}
                                        </span>
                                        {isExpanded ? (
                                            <ChevronUp size={20} className="text-[#62527A]" />
                                        ) : (
                                            <ChevronDown size={20} className="text-[#62527A]" />
                                        )}
                                    </div>
                                </button>

                                {isExpanded && (
                                    <div className="border-t border-[#F0EDF2] p-4 sm:p-6">
                                        <div className="space-y-3">
                                            {group.doses.map((dose) => {
                                                const status = profile.birthDate
                                                    ? getStatus(dose, profile.birthDate, records)
                                                    : "unknown";

                                                const record = records[dose.id];

                                                return (
                                                    <div
                                                        key={dose.id}
                                                        className="rounded-2xl border border-[#F0EDF2] p-4"
                                                    >
                                                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                                            <div className="flex items-start gap-3">
                                                                <div
                                                                    className={`mt-0.5 rounded-xl p-2.5 ${record
                                                                            ? "bg-[#EAF1EC] text-[#6E967C]"
                                                                            : "bg-[#F0EBF5] text-[#62527A]"
                                                                        }`}
                                                                >
                                                                    {record ? (
                                                                        <CheckCircle2 size={21} />
                                                                    ) : (
                                                                        <Syringe size={21} />
                                                                    )}
                                                                </div>

                                                                <div>
                                                                    <h4 className="font-semibold">
                                                                        {dose.name}
                                                                    </h4>

                                                                    <p className="mt-1 text-xs text-[#62527A]">
                                                                        {dose.abbreviation}
                                                                    </p>

                                                                    <p className="mt-2 text-xs leading-6 text-[#817A87]">
                                                                        {dose.description}
                                                                    </p>

                                                                    {profile.birthDate && (
                                                                        <p className="mt-1 text-xs text-[#99929F]">
                                                                            تاریخ پیشنهادی:{" "}
                                                                            {formatDate(
                                                                                addDays(
                                                                                    profile.birthDate,
                                                                                    dose.dueDays
                                                                                )
                                                                            )}
                                                                        </p>
                                                                    )}

                                                                    {record && (
                                                                        <p className="mt-2 text-xs font-medium text-[#6E967C]">
                                                                            تاریخ تطبیق: {formatDate(record.date)}
                                                                        </p>
                                                                    )}

                                                                    {record?.note && (
                                                                        <p className="mt-1 text-xs text-[#817A87]">
                                                                            یادداشت: {record.note}
                                                                        </p>
                                                                    )}

                                                                    {dose.note && (
                                                                        <p className="mt-2 text-xs leading-6 text-[#A18B64]">
                                                                            {dose.note}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                                                                {status === "done" && (
                                                                    <span className="rounded-full bg-[#EAF1EC] px-3 py-1.5 text-xs font-medium text-[#64866D]">
                                                                        تطبیق شده
                                                                    </span>
                                                                )}

                                                                {status === "pending" && (
                                                                    <span className="rounded-full bg-[#FBF1E7] px-3 py-1.5 text-xs font-medium text-[#A67B4B]">
                                                                        موعد گذشته / ثبت نشده
                                                                    </span>
                                                                )}

                                                                {status === "upcoming" && (
                                                                    <span className="rounded-full bg-[#F0EBF5] px-3 py-1.5 text-xs font-medium text-[#62527A]">
                                                                        در انتظار
                                                                    </span>
                                                                )}

                                                                {!profile.birthDate && (
                                                                    <span className="rounded-full bg-[#F5F2F6] px-3 py-1.5 text-xs text-[#817A87]">
                                                                        تاریخ تولد ثبت نشده
                                                                    </span>
                                                                )}

                                                                {record ? (
                                                                    <>
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => openRecordForm(dose)}
                                                                            className="rounded-xl border border-[#E8E1EC] p-2.5 text-[#62527A] hover:bg-[#F3EFF7]"
                                                                            aria-label="ویرایش ثبت"
                                                                        >
                                                                            <Pencil size={16} />
                                                                        </button>

                                                                        <button
                                                                            type="button"
                                                                            onClick={() => removeRecord(dose.id)}
                                                                            className="rounded-xl border border-[#F0E4E4] p-2.5 text-[#B77C7C] hover:bg-red-50"
                                                                            aria-label="حذف ثبت"
                                                                        >
                                                                            <Trash2 size={16} />
                                                                        </button>
                                                                    </>
                                                                ) : (
                                                                    <button
                                                                        type="button"
                                                                        disabled={!profile.birthDate}
                                                                        onClick={() => openRecordForm(dose)}
                                                                        className="flex items-center gap-2 rounded-xl bg-[#62527A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#514365] disabled:cursor-not-allowed disabled:opacity-40"
                                                                    >
                                                                        <Plus size={16} />
                                                                        ثبت واکسین
                                                                    </button>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </section>

                {/* Record Modal */}
                {editingDose && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-[#302B36]/55 p-3 sm:p-5"
                        onClick={() => setEditingDose(null)}
                    >
                        <div
                            dir="rtl"
                            role="dialog"
                            aria-modal="true"
                            className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-[26px] bg-white p-5 shadow-2xl sm:p-7"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="mb-6 flex items-start justify-between">
                                <div>
                                    <p className="text-xs text-[#9A91A4]">
                                        کتابچه واکسین طفل
                                    </p>
                                    <h2 className="mt-2 text-xl font-bold">
                                        ثبت تطبیق واکسین
                                    </h2>
                                    <p className="mt-2 text-sm text-[#62527A]">
                                        {editingDose.name} ({editingDose.abbreviation})
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setEditingDose(null)}
                                    className="rounded-xl p-2 text-[#99929F] hover:bg-[#F6F3F8]"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={saveRecord} className="space-y-4">
                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        تاریخ واقعی تطبیق واکسین
                                    </label>

                                    <input
                                        type="date"
                                        required
                                        max={today()}
                                        min={profile.birthDate || undefined}
                                        value={recordDate}
                                        onChange={(event) =>
                                            setRecordDate(event.target.value)
                                        }
                                        className="w-full rounded-xl border border-[#E8E1EC] bg-[#FDFCFE] px-4 py-3 outline-none focus:border-[#62527A]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium">
                                        یادداشت (اختیاری)
                                    </label>

                                    <textarea
                                        rows={3}
                                        value={recordNote}
                                        onChange={(event) =>
                                            setRecordNote(event.target.value)
                                        }
                                        placeholder="نام مرکز صحی یا یادداشت درباره واکسین..."
                                        className="w-full resize-none rounded-xl border border-[#E8E1EC] bg-[#FDFCFE] px-4 py-3 text-sm outline-none focus:border-[#62527A]"
                                    />
                                </div>

                                {recordError && (
                                    <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                                        {recordError}
                                    </p>
                                )}

                                <div className="flex gap-2 pt-2">
                                    <button
                                        type="submit"
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#62527A] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#514365]"
                                    >
                                        <Save size={17} />
                                        ذخیره در کتابچه
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setEditingDose(null)}
                                        className="rounded-xl border border-[#E8E1EC] px-4 py-3 text-sm text-[#77717D]"
                                    >
                                        لغو
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Information */}
                <section className="mt-7 grid gap-4 md:grid-cols-2">
                    <div className="rounded-[24px] border border-[#DDE8DF] bg-[#F1F6F2] p-5">
                        <div className="mb-3 flex items-center gap-2 text-[#64866D]">
                            <BookOpen size={21} />
                            <h3 className="font-bold">درباره واکسیناسیون</h3>
                        </div>

                        <p className="text-sm leading-7 text-[#586D5D]">
                            واکسین‌ها سیستم دفاعی بدن طفل را در برابر بیماری‌های خطرناک
                            آماده می‌سازند. برای دریافت واکسین‌ها، کتابچه واکسین را همراه
                            داشته باش و تاریخ هر دوز را با کارمند صحی بررسی کن.
                        </p>
                    </div>

                    <div className="rounded-[24px] border border-[#E8DDBE] bg-[#FBF6E9] p-5">
                        <div className="mb-3 flex items-center gap-2 text-[#A8884E]">
                            <AlertCircle size={21} />
                            <h3 className="font-bold">نکته مهم</h3>
                        </div>

                        <p className="text-sm leading-7 text-[#806E4C]">
                            اگر یک نوبت واکسین از دست رفته باشد، خودسرانه برنامه را از
                            ابتدا شروع نکن. کتابچه را به مرکز صحی ببر تا کارمند واکسین
                            برنامه جبرانی مناسب را تعیین کند. در جریان کمپاین‌های ملی نیز
                            به اطلاعیه‌های صحی توجه کن.
                        </p>
                    </div>
                </section>

                {/* Privacy and storage */}
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E9E2EF] bg-white p-4">
                    <Info size={20} className="mt-0.5 shrink-0 text-[#62527A]" />
                    <p className="text-xs leading-7 text-[#817A87]">
                        اطلاعات این کتابچه فعلاً در حافظه مرورگر همین دستگاه ذخیره می‌شود.
                        اگر حافظه مرورگر پاک شود یا از دستگاه دیگری استفاده کنی، اطلاعات
                        ممکن است در دسترس نباشد. برای همگام‌سازی و نگهداری امن در حساب
                        کاربری، باید بعداً آن را به Supabase وصل کنیم.
                    </p>
                </div>

                <p className="mt-5 text-center text-xs leading-6 text-[#A49CA8]">
                    برنامه آموزشی بر اساس معلومات منتشرشده درباره واکسیناسیون معمول طفل در افغانستان تنظیم شده است.
                    تاریخ دقیق و واجد شرایط بودن هر دوز را با مرکز صحی تأیید کن.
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
