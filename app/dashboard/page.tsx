
"use client";

import {
    useEffect,
    useMemo,
    useState,
    type ElementType,
    type ReactNode,
} from "react";

import Link from "next/link";

import {
    Baby,
    CalendarDays,
    CalendarHeart,
    CalendarCheck,
    ChevronLeft,
    ChevronRight,
    Heart,
    HeartHandshake,
    Flower2,
    Droplets,
    Syringe,
    ClipboardList,
    NotebookPen,
    Save,
    CheckCircle2,
    Sparkles,
    UserRound,
    Clock3,
    ShieldCheck,
    Stethoscope,
    BookOpen,
    Activity,
    Info,
    Trash2,
    Apple,
    Moon,
    Footprints,
    HeartPulse,
    Pill,
    Scale,
    Sun,
    Milk,
    Thermometer,
    CircleAlert,
    GraduationCap,
    type LucideIcon,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

/* =====================================================
   TYPES
===================================================== */

type StatusId =
    | "pregnant"
    | "breastfeeding"
    | "postpartum"
    | "planning"
    | "period"
    | "baby";

type HealthProfile = {
    statuses: StatusId[];
    pregnancyLastPeriodDate: string;
    pregnancyDueDate: string;
    babyBirthDate: string;
    postpartumDate: string;
    lastPeriodDate: string;
    cycleLength: number;
    babyName: string;
};

type CalendarNote = Record<string, string>;

type StatusOption = {
    id: StatusId;
    title: string;
    description: string;
    icon: ElementType;
    color: string;
    background: string;
};

type CalendarEvent = {
    title: string;
    description: string;
    icon: ElementType;
    color: string;
};

type QuickItem = {
    title: string;
    description: string;
    href: string;
    icon: LucideIcon;
    color: string;
    background: string;
};

type EducationItem = {
    title: string;
    description: string;
    icon: LucideIcon;
    color: string;
    background: string;
};

const PROFILE_KEY = "madar-health-profile";
const NOTES_KEY = "madar-dashboard-calendar-notes";

const DEFAULT_PROFILE: HealthProfile = {
    statuses: [],
    pregnancyLastPeriodDate: "",
    pregnancyDueDate: "",
    babyBirthDate: "",
    postpartumDate: "",
    lastPeriodDate: "",
    cycleLength: 28,
    babyName: "",
};

/* =====================================================
   STATUS OPTIONS
===================================================== */

const STATUS_OPTIONS: StatusOption[] = [
    {
        id: "pregnant",
        title: "باردار هستم",
        description: "پیگیری هفته‌های بارداری و معاینات",
        icon: Baby,
        color: "#62527A",
        background: "#F0ECF5",
    },
    {
        id: "breastfeeding",
        title: "شیرده هستم",
        description: "پیگیری شیردهی و مراقبت از مادر",
        icon: HeartHandshake,
        color: "#668873",
        background: "#EDF3EE",
    },
    {
        id: "postpartum",
        title: "تازه مادر شده‌ام",
        description: "مراقبت‌های پس از ولادت",
        icon: Heart,
        color: "#A16C82",
        background: "#F8EDF1",
    },
    {
        id: "planning",
        title: "قصد بارداری دارم",
        description: "آمادگی و پیگیری دورهٔ باروری",
        icon: CalendarHeart,
        color: "#8A7048",
        background: "#F6F0E5",
    },
    {
        id: "period",
        title: "پیگیری قاعدگی",
        description: "ثبت و پیگیری دورهٔ ماهوار",
        icon: Flower2,
        color: "#A16C82",
        background: "#F8EDF1",
    },
    {
        id: "baby",
        title: "پیگیری صحت طفل",
        description: "رشد، واکسین و مراقبت طفل",
        icon: Baby,
        color: "#668873",
        background: "#EDF3EE",
    },
];

/* =====================================================
   DATE HELPERS
===================================================== */

function parseDate(value: string): Date | null {
    if (!value) return null;

    const parts = value.split("-").map(Number);

    if (
        parts.length !== 3 ||
        parts.some((part) => !Number.isInteger(part))
    ) {
        return null;
    }

    const [year, month, day] = parts;

    if (
        !year ||
        month < 1 ||
        month > 12 ||
        day < 1 ||
        day > 31
    ) {
        return null;
    }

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

function toDateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function dateDifference(first: Date, second: Date): number {
    const a = new Date(
        first.getFullYear(),
        first.getMonth(),
        first.getDate()
    );

    const b = new Date(
        second.getFullYear(),
        second.getMonth(),
        second.getDate()
    );

    return Math.round(
        (b.getTime() - a.getTime()) / 86400000
    );
}

function formatDate(date: Date): string {
    return new Intl.DateTimeFormat("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(date);
}

function formatNumber(value: number): string {
    return new Intl.NumberFormat("fa-AF").format(value);
}

function getPersianWeekday(date: Date): string {
    return new Intl.DateTimeFormat("fa-AF", {
        weekday: "long",
    }).format(date);
}

function calculateDueDateFromLmp(
    lastPeriodDate: string,
    cycleLength = 28
): Date | null {
    const lastPeriod = parseDate(lastPeriodDate);

    if (!lastPeriod) return null;

    if (cycleLength < 21 || cycleLength > 35) {
        return null;
    }

    const dueDate = new Date(lastPeriod);

    dueDate.setDate(
        dueDate.getDate() + 280 + (cycleLength - 28)
    );

    return dueDate;
}

function getPregnancyInfo(
    dueDateValue: string,
    date = new Date()
) {
    const dueDate = parseDate(dueDateValue);

    if (!dueDate) return null;

    const remainingDays = dateDifference(date, dueDate);
    const passedDays = 280 - remainingDays;

    if (passedDays < 0 || passedDays > 315) {
        return null;
    }

    const weeks = Math.floor(passedDays / 7);
    const days = passedDays % 7;

    return {
        weeks,
        days,
        remainingDays,
        dueDate,
        progress: Math.min(
            100,
            Math.max(0, (passedDays / 280) * 100)
        ),
    };
}

function getBabyAge(
    birthDateValue: string,
    date = new Date()
) {
    const birthDate = parseDate(birthDateValue);

    if (!birthDate) return null;

    const days = dateDifference(birthDate, date);

    if (days < 0) return null;

    const months = Math.floor(days / 30.4375);

    const remainingDays = Math.max(
        0,
        days - Math.floor(months * 30.4375)
    );

    return {
        days,
        months,
        remainingDays,
        weeks: Math.floor(days / 7),
    };
}

function getCycleInfo(
    lastPeriodDate: string,
    cycleLength: number,
    date = new Date()
) {
    const start = parseDate(lastPeriodDate);

    if (!start || cycleLength < 21 || cycleLength > 35) {
        return null;
    }

    const elapsed = dateDifference(start, date);

    if (elapsed < 0) return null;

    const cycleDay = (elapsed % cycleLength) + 1;

    const nextPeriod = new Date(start);
    nextPeriod.setDate(
        nextPeriod.getDate() +
        (Math.floor(elapsed / cycleLength) + 1) * cycleLength
    );

    const ovulationDate = new Date(nextPeriod);
    ovulationDate.setDate(ovulationDate.getDate() - 14);

    const fertileStart = new Date(ovulationDate);
    fertileStart.setDate(fertileStart.getDate() - 5);

    const fertileEnd = new Date(ovulationDate);
    fertileEnd.setDate(fertileEnd.getDate() + 1);

    return {
        cycleDay,
        nextPeriod,
        ovulationDate,
        fertileStart,
        fertileEnd,
    };
}

function getPostpartumDays(
    postpartumDate: string,
    date = new Date()
) {
    const start = parseDate(postpartumDate);

    if (!start) return null;

    const days = dateDifference(start, date);

    if (days < 0) return null;

    return days;
}

/* =====================================================
   REUSABLE COMPONENTS
===================================================== */

function SectionTitle({
    title,
    description,
    icon: Icon,
}: {
    title: string;
    description?: string;
    icon: ElementType;
}) {
    return (
        <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
                <Icon size={21} />
            </div>

            <div>
                <h2 className="text-lg font-bold text-[#302B36]">
                    {title}
                </h2>

                {description && (
                    <p className="mt-1 text-sm leading-6 text-[#88818E]">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

function StatCard({
    title,
    value,
    description,
    icon: Icon,
    color = "#62527A",
    background = "#F0ECF5",
}: {
    title: string;
    value: string;
    description: string;
    icon: ElementType;
    color?: string;
    background?: string;
}) {
    return (
        <div className="rounded-2xl border border-[#EEEAF0] bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-sm">
            <div
                className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background, color }}
            >
                <Icon size={20} />
            </div>

            <p className="text-sm text-[#88818E]">
                {title}
            </p>

            <p className="mt-2 text-xl font-bold text-[#302B36]">
                {value}
            </p>

            <p className="mt-1 text-xs leading-5 text-[#99929E]">
                {description}
            </p>
        </div>
    );
}

function QuickLink({
    title,
    description,
    href,
    icon: Icon,
    color,
    background,
}: QuickItem) {
    return (
        <Link
            href={href}
            className="group flex items-center gap-3 rounded-2xl border border-[#EEEAF0] bg-white p-4 transition hover:-translate-y-0.5 hover:border-[#C9BED8] hover:shadow-sm"
        >
            <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                style={{ background, color }}
            >
                <Icon size={21} />
            </div>

            <div className="min-w-0 flex-1">
                <h3 className="font-bold text-[#302B36]">
                    {title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#88818E]">
                    {description}
                </p>
            </div>

            <ChevronLeft
                size={18}
                className="shrink-0 text-[#AFA0C8] transition group-hover:-translate-x-1"
            />
        </Link>
    );
}

function FormField({
    label,
    children,
    description,
}: {
    label: string;
    children: ReactNode;
    description?: string;
}) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                {label}
            </label>

            {children}

            {description && (
                <p className="mt-2 text-xs leading-5 text-[#99929E]">
                    {description}
                </p>
            )}
        </div>
    );
}

function EducationCard({
    title,
    description,
    icon: Icon,
    color,
    background,
}: EducationItem) {
    return (
        <div className="rounded-2xl border border-[#EEEAF0] bg-white p-4">
            <div
                className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ color, background }}
            >
                <Icon size={20} />
            </div>

            <h3 className="font-bold text-[#302B36]">
                {title}
            </h3>

            <p className="mt-2 text-xs leading-6 text-[#88818E]">
                {description}
            </p>
        </div>
    );
}

const fieldClass =
    "w-full rounded-xl border border-[#E8E2EB] bg-[#FBF9F6] px-4 py-3 text-sm text-[#302B36] outline-none transition focus:border-[#AFA0C8] focus:ring-2 focus:ring-[#AFA0C8]/20";

/* =====================================================
   MAIN DASHBOARD
===================================================== */

export default function DashboardPage() {
    const [profile, setProfile] = useState<HealthProfile>(
        DEFAULT_PROFILE
    );

    const [notes, setNotes] = useState<CalendarNote>({});
    const [loaded, setLoaded] = useState(false);
    const [userName, setUserName] = useState("");

    const [currentMonth, setCurrentMonth] = useState(() => {
        const today = new Date();

        return new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );
    });

    const [selectedDate, setSelectedDate] = useState(
        () => toDateKey(new Date())
    );

    const [noteText, setNoteText] = useState("");
    const [noteSaved, setNoteSaved] = useState(false);

    const today = new Date();
    const todayKey = toDateKey(today);

    /* -----------------------------------------
       LOAD PROFILE AND NOTES
    ----------------------------------------- */

    useEffect(() => {
        try {
            const savedProfile = localStorage.getItem(PROFILE_KEY);

            if (savedProfile) {
                const parsed = JSON.parse(savedProfile);

                const validStatuses = Array.isArray(parsed.statuses)
                    ? parsed.statuses.filter((status: string) =>
                        STATUS_OPTIONS.some(
                            (option) => option.id === status
                        )
                    )
                    : [];

                const cycleLength = Number(parsed.cycleLength);

                setProfile({
                    ...DEFAULT_PROFILE,
                    ...parsed,
                    statuses: validStatuses,
                    pregnancyLastPeriodDate:
                        parsed.pregnancyLastPeriodDate || "",
                    pregnancyDueDate:
                        parsed.pregnancyDueDate || "",
                    babyBirthDate:
                        parsed.babyBirthDate || "",
                    postpartumDate:
                        parsed.postpartumDate || "",
                    lastPeriodDate:
                        parsed.lastPeriodDate || "",
                    babyName:
                        parsed.babyName || "",
                    cycleLength:
                        cycleLength >= 21 && cycleLength <= 35
                            ? cycleLength
                            : 28,
                });
            }

            const savedNotes = localStorage.getItem(NOTES_KEY);

            if (savedNotes) {
                const parsedNotes = JSON.parse(savedNotes);

                if (
                    parsedNotes &&
                    typeof parsedNotes === "object" &&
                    !Array.isArray(parsedNotes)
                ) {
                    setNotes(parsedNotes);
                }
            }
        } catch (error) {
            console.error("MADAR dashboard loading error:", error);
        }

        setLoaded(true);
    }, []);

    /* -----------------------------------------
       LOAD USER FROM SUPABASE
    ----------------------------------------- */

    useEffect(() => {
        let active = true;

        async function loadUser() {
            try {
                const supabase = createClient();

                const {
                    data: { user },
                    error,
                } = await supabase.auth.getUser();

                if (error) throw error;

                if (!active || !user) return;

                const { data } = await supabase
                    .from("profiles")
                    .select("full_name")
                    .eq("id", user.id)
                    .maybeSingle();

                if (!active) return;

                setUserName(
                    data?.full_name ||
                    user.user_metadata?.full_name ||
                    user.email?.split("@")[0] ||
                    ""
                );
            } catch (error) {
                console.error("User profile loading error:", error);
            }
        }

        loadUser();

        return () => {
            active = false;
        };
    }, []);

    /* -----------------------------------------
       SAVE PROFILE
    ----------------------------------------- */

    useEffect(() => {
        if (!loaded) return;

        try {
            localStorage.setItem(
                PROFILE_KEY,
                JSON.stringify(profile)
            );

            window.dispatchEvent(
                new Event("madar-health-profile-updated")
            );
        } catch (error) {
            console.error("MADAR profile saving error:", error);
        }
    }, [profile, loaded]);

    /* -----------------------------------------
       SAVE NOTES
    ----------------------------------------- */

    useEffect(() => {
        if (!loaded) return;

        try {
            localStorage.setItem(
                NOTES_KEY,
                JSON.stringify(notes)
            );
        } catch (error) {
            console.error("MADAR notes saving error:", error);
        }
    }, [notes, loaded]);

    /* -----------------------------------------
       SELECTED NOTE
    ----------------------------------------- */

    useEffect(() => {
        setNoteText(notes[selectedDate] || "");
        setNoteSaved(false);
    }, [selectedDate, notes]);

    /* -----------------------------------------
       PROFILE ACTIONS
    ----------------------------------------- */

    function toggleStatus(status: StatusId) {
        setProfile((previous) => {
            const exists = previous.statuses.includes(status);

            return {
                ...previous,
                statuses: exists
                    ? previous.statuses.filter(
                        (item) => item !== status
                    )
                    : [...previous.statuses, status],
            };
        });
    }

    function updateProfile(
        field: keyof HealthProfile,
        value: string | number
    ) {
        setProfile((previous) => ({
            ...previous,
            [field]: value,
        }));
    }

    function updatePregnancyLastPeriod(value: string) {
        const dueDate = calculateDueDateFromLmp(
            value,
            profile.cycleLength
        );

        setProfile((previous) => ({
            ...previous,
            pregnancyLastPeriodDate: value,
            pregnancyDueDate: dueDate
                ? toDateKey(dueDate)
                : "",
        }));
    }

    function updateCycleLength(value: number) {
        const dueDate = calculateDueDateFromLmp(
            profile.pregnancyLastPeriodDate,
            value
        );

        setProfile((previous) => ({
            ...previous,
            cycleLength: value,
            pregnancyDueDate: previous.pregnancyLastPeriodDate
                ? dueDate
                    ? toDateKey(dueDate)
                    : ""
                : previous.pregnancyDueDate,
        }));
    }

    function updatePeriodCycleLength(value: number) {
        setProfile((previous) => ({
            ...previous,
            cycleLength: value,
        }));
    }

    /* -----------------------------------------
       NOTES
    ----------------------------------------- */

    function saveNote() {
        const value = noteText.trim();

        if (!value) return;

        setNotes((previous) => ({
            ...previous,
            [selectedDate]: value,
        }));

        setNoteSaved(true);
    }

    function removeNote() {
        setNotes((previous) => {
            const updated = { ...previous };
            delete updated[selectedDate];
            return updated;
        });

        setNoteText("");
        setNoteSaved(false);
    }

    /* -----------------------------------------
       CALENDAR
    ----------------------------------------- */

    const calendarDays = useMemo(() => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();

        const firstDay = new Date(year, month, 1);
        const daysInMonth = new Date(
            year,
            month + 1,
            0
        ).getDate();

        const offset = (firstDay.getDay() + 1) % 7;

        const cells: Array<Date | null> = [];

        for (let i = 0; i < offset; i++) {
            cells.push(null);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            cells.push(new Date(year, month, day));
        }

        while (cells.length % 7 !== 0) {
            cells.push(null);
        }

        return cells;
    }, [currentMonth]);

    const selectedDateObject =
        parseDate(selectedDate) || today;

    /* -----------------------------------------
       CALCULATIONS
    ----------------------------------------- */

    const pregnancyInfo = getPregnancyInfo(
        profile.pregnancyDueDate,
        selectedDateObject
    );

    const babyAge = getBabyAge(
        profile.babyBirthDate,
        selectedDateObject
    );

    const cycleInfo = getCycleInfo(
        profile.lastPeriodDate,
        profile.cycleLength,
        selectedDateObject
    );

    const postpartumDays = getPostpartumDays(
        profile.postpartumDate,
        selectedDateObject
    );

    const periodDate = parseDate(profile.lastPeriodDate);

    const periodCycleDay = periodDate
        ? dateDifference(periodDate, selectedDateObject)
        : -1;

    const normalizedCycleDay =
        periodCycleDay >= 0
            ? (periodCycleDay % profile.cycleLength) + 1
            : null;

    const estimatedNextPeriod = cycleInfo?.nextPeriod || null;

    const selectedStatuses = STATUS_OPTIONS.filter(
        (item) => profile.statuses.includes(item.id)
    );

    const hasPregnancy = profile.statuses.includes("pregnant");
    const hasBreastfeeding = profile.statuses.includes("breastfeeding");
    const hasPostpartum = profile.statuses.includes("postpartum");
    const hasPlanning = profile.statuses.includes("planning");
    const hasPeriod = profile.statuses.includes("period");
    const hasBaby = profile.statuses.includes("baby");

    const hasBabyRelatedStatus =
        hasBaby || hasBreastfeeding || hasPostpartum;

    /* -----------------------------------------
       DYNAMIC PAGE TITLE
    ----------------------------------------- */

    const dashboardTitle = useMemo(() => {
        if (profile.statuses.length === 0) {
            return "داشبورد صحت مادر";
        }

        if (profile.statuses.length === 1) {
            const status = STATUS_OPTIONS.find(
                (item) => item.id === profile.statuses[0]
            );

            return status?.title || "داشبورد مادر";
        }

        return "داشبورد اختصاصی شما";
    }, [profile.statuses]);

    const dashboardDescription = useMemo(() => {
        if (profile.statuses.length === 0) {
            return "برای تنظیم امکانات داشبورد، وضعیت فعلی خود را انتخاب کنید.";
        }

        if (hasPregnancy && hasBabyRelatedStatus) {
            return "مراقبت از بارداری، صحت خود و طفل‌تان را در یک مکان پیگیری کنید.";
        }

        if (hasPregnancy) {
            return "معلومات بارداری، معاینات و مراقبت‌های روزانهٔ خود را پیگیری کنید.";
        }

        if (hasBreastfeeding) {
            return "شیردهی، تغذیه و مراقبت از خود و طفل‌تان را دنبال کنید.";
        }

        if (hasPostpartum) {
            return "مراقبت‌های پس از ولادت و وضعیت صحت خود را پیگیری کنید.";
        }

        if (hasPeriod) {
            return "دورهٔ قاعدگی، تاریخ‌های مهم و تغییرات بدن خود را ثبت کنید.";
        }

        if (hasPlanning) {
            return "برای بارداری سالم آماده شوید و دورهٔ باروری خود را پیگیری کنید.";
        }

        if (hasBaby) {
            return "رشد، تغذیه، واکسین و مراقبت‌های طفل خود را دنبال کنید.";
        }

        return "تمام معلومات و مراقبت‌های صحی خود را مدیریت کنید.";
    }, [
        profile.statuses,
        hasPregnancy,
        hasBabyRelatedStatus,
        hasBreastfeeding,
        hasPostpartum,
        hasPeriod,
        hasPlanning,
        hasBaby,
    ]);

    /* -----------------------------------------
       EVENTS FOR SELECTED DATE
    ----------------------------------------- */

    const selectedDateEvents = useMemo(() => {
        const events: CalendarEvent[] = [];
        const date = selectedDateObject;

        if (profile.statuses.includes("pregnant")) {
            const info = getPregnancyInfo(
                profile.pregnancyDueDate,
                date
            );

            if (info) {
                events.push({
                    title: `هفتهٔ ${formatNumber(info.weeks + 1)} بارداری`,
                    description: `${formatNumber(info.weeks)} هفته و ${formatNumber(info.days)} روز تکمیل شده است.`,
                    icon: Baby,
                    color: "#62527A",
                });

                events.push({
                    title: "تاریخ احتمالی ولادت",
                    description:
                        info.remainingDays >= 0
                            ? `${formatNumber(info.remainingDays)} روز تا تاریخ احتمالی ولادت باقی مانده است.`
                            : `${formatNumber(Math.abs(info.remainingDays))} روز از تاریخ احتمالی ولادت گذشته است.`,
                    icon: CalendarHeart,
                    color: "#A16C82",
                });
            }
        }

        if (
            profile.statuses.includes("baby") ||
            profile.statuses.includes("breastfeeding") ||
            profile.statuses.includes("postpartum")
        ) {
            const age = getBabyAge(
                profile.babyBirthDate,
                date
            );

            if (age) {
                events.push({
                    title: "سن طفل",
                    description:
                        age.months > 0
                            ? `${formatNumber(age.months)} ماه و ${formatNumber(age.remainingDays)} روز`
                            : `${formatNumber(age.days)} روز`,
                    icon: Baby,
                    color: "#668873",
                });
            }
        }

        if (profile.statuses.includes("period")) {
            const info = getCycleInfo(
                profile.lastPeriodDate,
                profile.cycleLength,
                date
            );

            if (info) {
                events.push({
                    title: "روز دورهٔ قاعدگی",
                    description: `روز ${formatNumber(info.cycleDay)} از دورهٔ ثبت‌شده`,
                    icon: Flower2,
                    color: "#A16C82",
                });

                events.push({
                    title: "دورهٔ بعدی",
                    description: `تاریخ تخمینی: ${formatDate(info.nextPeriod)}`,
                    icon: CalendarHeart,
                    color: "#A16C82",
                });
            }
        }

        if (profile.statuses.includes("breastfeeding")) {
            events.push({
                title: "پیگیری شیردهی",
                description:
                    "وضعیت تغذیهٔ طفل و جلسات شیردهی را ثبت کنید.",
                icon: HeartHandshake,
                color: "#668873",
            });
        }

        if (profile.statuses.includes("postpartum")) {
            const days = getPostpartumDays(
                profile.postpartumDate,
                date
            );

            if (days !== null) {
                events.push({
                    title: "روزهای پس از ولادت",
                    description: `${formatNumber(days)} روز از ولادت گذشته است.`,
                    icon: Heart,
                    color: "#A16C82",
                });
            }
        }

        if (profile.statuses.includes("planning")) {
            const info = getCycleInfo(
                profile.lastPeriodDate,
                profile.cycleLength,
                date
            );

            if (info) {
                events.push({
                    title: "زمان تخمینی تخمک‌گذاری",
                    description: formatDate(info.ovulationDate),
                    icon: CalendarHeart,
                    color: "#8A7048",
                });
            }
        }

        if (notes[selectedDate]) {
            events.push({
                title: "یادداشت شخصی",
                description: notes[selectedDate],
                icon: NotebookPen,
                color: "#62527A",
            });
        }

        return events;
    }, [
        selectedDate,
        profile,
        notes,
        selectedDateObject,
    ]);

    /* -----------------------------------------
       MONTH NAVIGATION
    ----------------------------------------- */

    const monthTitle = new Intl.DateTimeFormat("fa-AF", {
        year: "numeric",
        month: "long",
    }).format(currentMonth);

    function changeMonth(direction: number) {
        setCurrentMonth((previous) => {
            return new Date(
                previous.getFullYear(),
                previous.getMonth() + direction,
                1
            );
        });
    }

    function goToToday() {
        setCurrentMonth(
            new Date(today.getFullYear(), today.getMonth(), 1)
        );

        setSelectedDate(todayKey);
    }

    /* -----------------------------------------
       DYNAMIC QUICK LINKS
    ----------------------------------------- */

    const quickLinks = useMemo<QuickItem[]>(() => {
        const items: QuickItem[] = [];

        if (hasPregnancy) {
            items.push(
                {
                    title: "پیگیری بارداری",
                    description: "هفته‌ها و مراحل بارداری",
                    href: "/dashboard/pregnancy",
                    icon: Baby,
                    color: "#62527A",
                    background: "#F0ECF5",
                },
                {
                    title: "پیگیری افزایش وزن",
                    description: "ثبت تغییرات وزن در بارداری",
                    href: "/calculators/weight-tracker",
                    icon: Activity,
                    color: "#668873",
                    background: "#EDF3EE",
                },
                {
                    title: "حرکات طفل",
                    description: "ثبت حرکات جنین",
                    href: "/calculators/fetal-movement",
                    icon: Heart,
                    color: "#A16C82",
                    background: "#F8EDF1",
                },
                {
                    title: "انقباضات رحم",
                    description: "ثبت زمان و فاصلهٔ انقباضات",
                    href: "/calculators/contractions",
                    icon: Clock3,
                    color: "#8A7048",
                    background: "#F6F0E5",
                },
                {
                    title: "مراقبت‌های بارداری",
                    description: "معاینات و آموزش‌های بارداری",
                    href: "/dashboard/pregnancy-care",
                    icon: Stethoscope,
                    color: "#62527A",
                    background: "#F0ECF5",
                }
            );
        }

        if (hasBreastfeeding) {
            items.push(
                {
                    title: "پیگیری شیردهی",
                    description: "ثبت جلسات و دفعات شیردهی",
                    href: "/dashboard/breastfeeding",
                    icon: HeartHandshake,
                    color: "#668873",
                    background: "#EDF3EE",
                },
                {
                    title: "تغذیهٔ مادر شیرده",
                    description: "معلومات تغذیه در دوران شیردهی",
                    href: "/library",
                    icon: Apple,
                    color: "#8A7048",
                    background: "#F6F0E5",
                },
                {
                    title: "مراقبت از پستان",
                    description: "آموزش مراقبت هنگام شیردهی",
                    href: "/library",
                    icon: HeartPulse,
                    color: "#A16C82",
                    background: "#F8EDF1",
                }
            );
        }

        if (hasPostpartum) {
            items.push(
                {
                    title: "صحت مادر",
                    description: "مراقبت‌های پس از ولادت",
                    href: "/mother-health",
                    icon: Heart,
                    color: "#A16C82",
                    background: "#F8EDF1",
                },
                {
                    title: "پیگیری پس از ولادت",
                    description: "مراقبت و وضعیت روزانهٔ مادر",
                    href: "/mother-health",
                    icon: HeartPulse,
                    color: "#62527A",
                    background: "#F0ECF5",
                }
            );
        }

        if (hasBaby || hasBreastfeeding || hasPostpartum) {
            items.push(
                {
                    title: "تقویم واکسین طفل",
                    description: "پیگیری واکسین‌های ضروری طفل",
                    href: "/calculators/vaccination",
                    icon: Syringe,
                    color: "#668873",
                    background: "#EDF3EE",
                },
                {
                    title: "مراقبت از نوزاد",
                    description: "آموزش مراقبت و نگهداری از نوزاد",
                    href: "/newborn-care",
                    icon: Baby,
                    color: "#62527A",
                    background: "#F0ECF5",
                }
            );
        }

        if (hasPlanning || hasPeriod) {
            items.push(
                {
                    title: "پیگیری قاعدگی",
                    description: "ثبت دوره و مشاهدهٔ تاریخ‌ها",
                    href: "/calculators/period",
                    icon: Flower2,
                    color: "#A16C82",
                    background: "#F8EDF1",
                }
            );
        }

        if (hasPlanning) {
            items.push(
                {
                    title: "آمادگی برای بارداری",
                    description: "مراقبت‌های پیش از بارداری",
                    href: "/pregnancy-readiness",
                    icon: CalendarHeart,
                    color: "#8A7048",
                    background: "#F6F0E5",
                }
            );
        }

        items.push(
            {
                title: "مقالات صحت",
                description: "مطالعهٔ مطالب آموزشی صحت",
                href: "/articles",
                icon: BookOpen,
                color: "#62527A",
                background: "#F0ECF5",
            },
            {
                title: "یادآوری‌ها",
                description: "مدیریت یادآوری‌های شخصی",
                href: "/dashboard/reminders",
                icon: CalendarCheck,
                color: "#668873",
                background: "#EDF3EE",
            },
            {
                title: "داکتران و مراکز صحی",
                description: "معلومات خدمات صحی",
                href: "/dashboard/doctors",
                icon: Stethoscope,
                color: "#A16C82",
                background: "#F8EDF1",
            }
        );

        return items;
    }, [
        hasPregnancy,
        hasBreastfeeding,
        hasPostpartum,
        hasBaby,
        hasPlanning,
        hasPeriod,
    ]);

    /* -----------------------------------------
       DYNAMIC EDUCATION
    ----------------------------------------- */

    const educationItems = useMemo<EducationItem[]>(() => {
        const items: EducationItem[] = [];

        if (hasPregnancy) {
            items.push(
                {
                    title: "تغذیه در بارداری",
                    description:
                        "با غذاهای متنوع و سالم، نیازهای بدن خود و رشد طفل را حمایت کنید.",
                    icon: Apple,
                    color: "#668873",
                    background: "#EDF3EE",
                },
                {
                    title: "معاینات بارداری",
                    description:
                        "معاینات منظم به بررسی وضعیت صحت مادر و رشد طفل کمک می‌کند.",
                    icon: Stethoscope,
                    color: "#62527A",
                    background: "#F0ECF5",
                },
                {
                    title: "نشانه‌های خطر",
                    description:
                        "خون‌ریزی، درد شدید و کاهش حرکات طفل نیازمند بررسی فوری است.",
                    icon: ShieldCheck,
                    color: "#A16C82",
                    background: "#F8EDF1",
                }
            );
        }

        if (hasBreastfeeding) {
            items.push(
                {
                    title: "روش درست شیردهی",
                    description:
                        "گرفتن درست پستان توسط طفل به شیردهی مؤثر کمک می‌کند.",
                    icon: Milk,
                    color: "#668873",
                    background: "#EDF3EE",
                },
                {
                    title: "تغذیهٔ مادر شیرده",
                    description:
                        "غذاهای متنوع و نوشیدن آب کافی برای صحت مادر اهمیت دارد.",
                    icon: Apple,
                    color: "#8A7048",
                    background: "#F6F0E5",
                },
                {
                    title: "مراقبت از پستان",
                    description:
                        "در صورت درد شدید، سرخی، تب یا مشکل در شیردهی مشورهٔ صحی بگیرید.",
                    icon: HeartPulse,
                    color: "#A16C82",
                    background: "#F8EDF1",
                }
            );
        }

        if (hasPostpartum) {
            items.push(
                {
                    title: "تغذیه پس از ولادت",
                    description:
                        "تغذیهٔ مناسب به بازیابی توان و صحت مادر کمک می‌کند.",
                    icon: Apple,
                    color: "#668873",
                    background: "#EDF3EE",
                },
                {
                    title: "استراحت و خواب",
                    description:
                        "استراحت کافی و کمک گرفتن از خانواده در دوران پس از ولادت مهم است.",
                    icon: Moon,
                    color: "#62527A",
                    background: "#F0ECF5",
                },
                {
                    title: "نشانه‌های خطر پس از ولادت",
                    description:
                        "خون‌ریزی شدید، تب، سردردی شدید یا تنگی نفس نیازمند رسیدگی فوری است.",
                    icon: ShieldCheck,
                    color: "#A16C82",
                    background: "#F8EDF1",
                }
            );
        }

        if (hasPeriod) {
            items.push(
                {
                    title: "شناخت دورهٔ قاعدگی",
                    description:
                        "ثبت تاریخ شروع و پایان دوره به شناخت الگوی قاعدگی کمک می‌کند.",
                    icon: CalendarHeart,
                    color: "#A16C82",
                    background: "#F8EDF1",
                },
                {
                    title: "مراقبت هنگام قاعدگی",
                    description:
                        "بهداشت شخصی، استراحت و تغذیهٔ مناسب را فراموش نکنید.",
                    icon: Droplets,
                    color: "#62527A",
                    background: "#F0ECF5",
                }
            );
        }

        if (hasPlanning) {
            items.push(
                {
                    title: "آمادگی پیش از بارداری",
                    description:
                        "برای بررسی وضعیت صحت و برنامه‌ریزی بارداری با داکتر مشوره کنید.",
                    icon: CalendarHeart,
                    color: "#8A7048",
                    background: "#F6F0E5",
                },
                {
                    title: "تغذیه و فولیک اسید",
                    description:
                        "دربارهٔ نیاز به فولیک اسید و تغذیهٔ پیش از بارداری با کارمند صحی مشوره کنید.",
                    icon: Apple,
                    color: "#668873",
                    background: "#EDF3EE",
                }
            );
        }

        if (hasBaby) {
            items.push(
                {
                    title: "رشد و وزن طفل",
                    description:
                        "رشد طفل باید با توجه به سن و منحنی‌های رشد بررسی شود.",
                    icon: Activity,
                    color: "#668873",
                    background: "#EDF3EE",
                },
                {
                    title: "واکسین‌های طفل",
                    description:
                        "واکسین‌ها را مطابق تقویم رسمی واکسیناسیون پیگیری کنید.",
                    icon: Syringe,
                    color: "#62527A",
                    background: "#F0ECF5",
                },
                {
                    title: "تغذیهٔ طفل",
                    description:
                        "تغذیهٔ طفل باید متناسب با سن و مرحلهٔ رشد او باشد.",
                    icon: Baby,
                    color: "#A16C82",
                    background: "#F8EDF1",
                }
            );
        }

        return items;
    }, [
        hasPregnancy,
        hasBreastfeeding,
        hasPostpartum,
        hasPeriod,
        hasPlanning,
        hasBaby,
    ]);

    /* -----------------------------------------
       LOADING
    ----------------------------------------- */

    if (!loaded) {
        return (
            <div
                dir="rtl"
                className="flex min-h-[60vh] items-center justify-center bg-[#FBF9F6]"
            >
                <div className="text-center">
                    <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-[#E8E1EF] border-t-[#62527A]" />

                    <p className="text-sm text-[#88818E]">
                        در حال آماده‌سازی داشبورد...
                    </p>
                </div>
            </div>
        );
    }

    /* =====================================================
       MAIN UI
    ===================================================== */

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] pb-16"
        >
            <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">

                {/* WELCOME HEADER */}

                <section className="relative mb-8 overflow-hidden rounded-[28px] bg-[#62527A] p-6 text-white sm:p-8">
                    <div className="pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full bg-white/5" />

                    <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/5" />

                    <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div>
                            <div className="mb-3 flex items-center gap-2 text-sm text-white/75">
                                <Sparkles size={16} />
                                <span>
                                    مرکز مراقبت و پیگیری صحت مادر
                                </span>
                            </div>

                            <h1 className="text-2xl font-bold sm:text-3xl">
                                {userName
                                    ? `سلام ${userName} عزیز!`
                                    : "به داشبورد مادر خوش آمدید"}
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-white/80">
                                {dashboardDescription}
                            </p>
                        </div>

                        <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                                <CalendarDays size={25} />
                            </div>

                            <div>
                                <p className="text-xs text-white/70">
                                    امروز
                                </p>

                                <p className="mt-1 font-semibold">
                                    {formatDate(today)}
                                </p>

                                <p className="mt-1 text-xs text-white/70">
                                    {getPersianWeekday(today)}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* STATUS SELECTION */}

                <section className="mb-8 rounded-[26px] border border-[#EEEAF0] bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <div className="flex items-center gap-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A]">
                                    <UserRound size={21} />
                                </div>

                                <h2 className="text-xl font-bold text-[#302B36]">
                                    وضعیت فعلی شما
                                </h2>
                            </div>

                            <p className="mt-3 text-sm leading-6 text-[#88818E]">
                                وضعیت خود را انتخاب کنید تا تمام بخش‌های داشبورد
                                بر اساس نیازهای شما تنظیم شود.
                            </p>
                        </div>

                        {profile.statuses.length > 0 && (
                            <span className="w-fit rounded-full bg-[#EDF3EE] px-4 py-2 text-xs font-semibold text-[#668873]">
                                {formatNumber(profile.statuses.length)} وضعیت انتخاب شده
                            </span>
                        )}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {STATUS_OPTIONS.map((item) => {
                            const active = profile.statuses.includes(item.id);
                            const Icon = item.icon;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => toggleStatus(item.id)}
                                    aria-pressed={active}
                                    className={`relative flex min-h-[105px] items-center gap-4 rounded-2xl border p-4 text-right transition ${active
                                            ? "border-[#AFA0C8] bg-[#F7F4FA] shadow-sm"
                                            : "border-[#EEEAF0] bg-white hover:border-[#D8D0E2] hover:bg-[#FCFBFD]"
                                        }`}
                                >
                                    <div
                                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                                        style={{
                                            background: item.background,
                                            color: item.color,
                                        }}
                                    >
                                        <Icon size={24} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-bold text-[#302B36]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-1 text-xs leading-5 text-[#88818E]">
                                            {item.description}
                                        </p>
                                    </div>

                                    <div
                                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${active
                                                ? "border-[#62527A] bg-[#62527A] text-white"
                                                : "border-[#DCD6E2] text-transparent"
                                            }`}
                                    >
                                        <CheckCircle2 size={16} />
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <p className="mt-4 text-xs leading-6 text-[#99929E]">
                        می‌توانید چند وضعیت را هم‌زمان انتخاب کنید.
                        بخش‌های مربوط به هر وضعیت به‌صورت جداگانه نمایش داده می‌شوند.
                    </p>
                </section>

                {/* NO STATUS */}

                {profile.statuses.length === 0 && (
                    <section className="mb-8 rounded-[26px] border border-dashed border-[#CFC4DA] bg-[#F7F4FA] p-8 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#62527A]">
                            <CalendarHeart size={30} />
                        </div>

                        <h2 className="mt-4 text-lg font-bold text-[#302B36]">
                            داشبورد خود را تنظیم کنید
                        </h2>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#88818E]">
                            برای نمایش معلومات، ابزارها و مراقبت‌های مخصوص خود،
                            یکی از وضعیت‌های بالا را انتخاب کنید.
                        </p>
                    </section>
                )}

                {/* PERSONAL INFORMATION */}

                {profile.statuses.length > 0 && (
                    <section className="mb-8 rounded-[26px] border border-[#EEEAF0] bg-white p-5 shadow-sm sm:p-7">
                        <SectionTitle
                            title="اطلاعات تکمیلی شما"
                            description="معلومات زیر را ثبت کنید تا محاسبات و پیگیری‌ها دقیق‌تر تنظیم شوند."
                            icon={ClipboardList}
                        />

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                            {/* PREGNANCY */}

                            {hasPregnancy && (
                                <>
                                    <FormField
                                        label="تاریخ اولین روز آخرین قاعدگی"
                                        description="برای محاسبهٔ تقریبی سن بارداری و تاریخ احتمالی ولادت."
                                    >
                                        <input
                                            type="date"
                                            value={profile.pregnancyLastPeriodDate}
                                            max={todayKey}
                                            onChange={(e) =>
                                                updatePregnancyLastPeriod(e.target.value)
                                            }
                                            className={fieldClass}
                                        />
                                    </FormField>

                                    <FormField
                                        label="طول معمول دورهٔ قاعدگی"
                                        description="طول معمول دورهٔ خود را انتخاب کنید."
                                    >
                                        <select
                                            value={profile.cycleLength}
                                            onChange={(e) =>
                                                updateCycleLength(Number(e.target.value))
                                            }
                                            className={fieldClass}
                                        >
                                            {Array.from(
                                                { length: 15 },
                                                (_, i) => i + 21
                                            ).map((day) => (
                                                <option key={day} value={day}>
                                                    {formatNumber(day)} روز
                                                </option>
                                            ))}
                                        </select>
                                    </FormField>

                                    <div className="rounded-2xl border border-[#DCD3E8] bg-[#F7F4FA] p-4">
                                        <div className="mb-3 flex items-center gap-2 text-[#62527A]">
                                            <CalendarHeart size={19} />

                                            <span className="text-sm font-bold">
                                                تاریخ احتمالی ولادت
                                            </span>
                                        </div>

                                        {profile.pregnancyDueDate &&
                                            parseDate(profile.pregnancyDueDate) ? (
                                            <>
                                                <p className="text-xl font-bold text-[#62527A]">
                                                    {formatDate(
                                                        parseDate(profile.pregnancyDueDate)!
                                                    )}
                                                </p>

                                                <p className="mt-2 text-xs leading-5 text-[#88818E]">
                                                    این تاریخ بر اساس آخرین قاعدگی محاسبه شده است.
                                                </p>
                                            </>
                                        ) : (
                                            <p className="text-sm leading-6 text-[#99929E]">
                                                تاریخ آخرین قاعدگی را وارد کنید.
                                            </p>
                                        )}
                                    </div>
                                </>
                            )}

                            {/* BABY AND BREASTFEEDING */}

                            {hasBabyRelatedStatus && (
                                <>
                                    <FormField label="نام طفل">
                                        <input
                                            type="text"
                                            value={profile.babyName}
                                            onChange={(e) =>
                                                updateProfile("babyName", e.target.value)
                                            }
                                            placeholder="نام طفل خود را بنویسید"
                                            className={fieldClass}
                                        />
                                    </FormField>

                                    <FormField
                                        label="تاریخ تولد طفل"
                                        description="برای محاسبهٔ سن طفل و تنظیم مراقبت‌ها."
                                    >
                                        <input
                                            type="date"
                                            value={profile.babyBirthDate}
                                            max={todayKey}
                                            onChange={(e) =>
                                                updateProfile("babyBirthDate", e.target.value)
                                            }
                                            className={fieldClass}
                                        />
                                    </FormField>
                                </>
                            )}

                            {/* POSTPARTUM */}

                            {hasPostpartum && (
                                <FormField
                                    label="تاریخ ولادت مادر"
                                    description="برای محاسبهٔ مدت سپری‌شده پس از ولادت."
                                >
                                    <input
                                        type="date"
                                        value={profile.postpartumDate}
                                        max={todayKey}
                                        onChange={(e) =>
                                            updateProfile("postpartumDate", e.target.value)
                                        }
                                        className={fieldClass}
                                    />
                                </FormField>
                            )}

                            {/* PERIOD AND PLANNING */}

                            {(hasPeriod || hasPlanning) && (
                                <>
                                    <FormField
                                        label="تاریخ شروع آخرین قاعدگی"
                                        description="اولین روز آخرین دورهٔ قاعدگی را وارد کنید."
                                    >
                                        <input
                                            type="date"
                                            value={profile.lastPeriodDate}
                                            max={todayKey}
                                            onChange={(e) =>
                                                updateProfile("lastPeriodDate", e.target.value)
                                            }
                                            className={fieldClass}
                                        />
                                    </FormField>

                                    <FormField
                                        label="طول معمول دورهٔ قاعدگی"
                                        description="معمولاً بین ۲۱ تا ۳۵ روز."
                                    >
                                        <select
                                            value={profile.cycleLength}
                                            onChange={(e) =>
                                                updatePeriodCycleLength(Number(e.target.value))
                                            }
                                            className={fieldClass}
                                        >
                                            {Array.from(
                                                { length: 15 },
                                                (_, i) => i + 21
                                            ).map((day) => (
                                                <option key={day} value={day}>
                                                    {formatNumber(day)} روز
                                                </option>
                                            ))}
                                        </select>
                                    </FormField>
                                </>
                            )}
                        </div>

                        <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#EDF3EE] p-3 text-xs leading-6 text-[#668873]">
                            <CheckCircle2
                                size={17}
                                className="mt-1 shrink-0"
                            />

                            <span>
                                معلومات شما به‌صورت خودکار در مرورگر ذخیره می‌شود.
                                محاسبات تقویم و تاریخ‌ها تخمینی هستند و جای معاینهٔ داکتر یا قابله را نمی‌گیرند.
                            </span>
                        </div>
                    </section>
                )}

                {/* DYNAMIC SUMMARY */}

                {profile.statuses.length > 0 && (
                    <section className="mb-8">
                        <SectionTitle
                            title="خلاصهٔ وضعیت شما"
                            description="معلومات مهم بر اساس وضعیت انتخاب‌شده"
                            icon={Activity}
                        />

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

                            {/* PREGNANCY CARDS */}

                            {hasPregnancy && (
                                <>
                                    <StatCard
                                        title="هفتهٔ بارداری"
                                        value={
                                            pregnancyInfo
                                                ? formatNumber(pregnancyInfo.weeks + 1)
                                                : "ثبت نشده"
                                        }
                                        description={
                                            pregnancyInfo
                                                ? `${formatNumber(pregnancyInfo.days)} روز از هفته تکمیل شده است`
                                                : "تاریخ آخرین قاعدگی را ثبت کنید"
                                        }
                                        icon={Baby}
                                    />

                                    <StatCard
                                        title="روزهای باقی‌مانده"
                                        value={
                                            pregnancyInfo &&
                                                pregnancyInfo.remainingDays >= 0
                                                ? formatNumber(pregnancyInfo.remainingDays)
                                                : "—"
                                        }
                                        description="تا تاریخ احتمالی ولادت"
                                        icon={CalendarHeart}
                                        color="#A16C82"
                                        background="#F8EDF1"
                                    />
                                </>
                            )}

                            {/* BABY CARDS */}

                            {hasBabyRelatedStatus && (
                                <StatCard
                                    title="سن طفل"
                                    value={
                                        babyAge
                                            ? babyAge.months > 0
                                                ? `${formatNumber(babyAge.months)} ماه`
                                                : `${formatNumber(babyAge.days)} روز`
                                            : "ثبت نشده"
                                    }
                                    description={
                                        profile.babyName ||
                                        "تاریخ تولد طفل را ثبت کنید"
                                    }
                                    icon={Baby}
                                    color="#668873"
                                    background="#EDF3EE"
                                />
                            )}

                            {/* POSTPARTUM */}

                            {hasPostpartum && (
                                <StatCard
                                    title="روزهای پس از ولادت"
                                    value={
                                        postpartumDays !== null
                                            ? formatNumber(postpartumDays)
                                            : "ثبت نشده"
                                    }
                                    description="از تاریخ ولادت مادر"
                                    icon={Heart}
                                    color="#A16C82"
                                    background="#F8EDF1"
                                />
                            )}

                            {/* PERIOD */}

                            {hasPeriod && (
                                <StatCard
                                    title="روز دورهٔ قاعدگی"
                                    value={
                                        normalizedCycleDay
                                            ? formatNumber(normalizedCycleDay)
                                            : "ثبت نشده"
                                    }
                                    description="بر اساس تاریخ ثبت‌شده"
                                    icon={Flower2}
                                    color="#A16C82"
                                    background="#F8EDF1"
                                />
                            )}

                            {/* PLANNING */}

                            {hasPlanning && (
                                <StatCard
                                    title="روز تخمک‌گذاری تخمینی"
                                    value={
                                        cycleInfo
                                            ? formatDate(cycleInfo.ovulationDate)
                                            : "ثبت نشده"
                                    }
                                    description="تخمین بر اساس دورهٔ ثبت‌شده"
                                    icon={CalendarHeart}
                                    color="#8A7048"
                                    background="#F6F0E5"
                                />
                            )}

                            {/* BREASTFEEDING */}

                            {hasBreastfeeding && (
                                <StatCard
                                    title="پیگیری شیردهی"
                                    value="فعال"
                                    description="جلسات شیردهی خود را ثبت کنید"
                                    icon={HeartHandshake}
                                    color="#668873"
                                    background="#EDF3EE"
                                />
                            )}
                        </div>

                        {/* PREGNANCY PROGRESS */}

                        {hasPregnancy && pregnancyInfo && (
                            <div className="mt-4 rounded-2xl border border-[#EEEAF0] bg-white p-5">
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    <div>
                                        <h3 className="font-bold text-[#302B36]">
                                            پیشرفت بارداری
                                        </h3>

                                        <p className="mt-1 text-xs text-[#99929E]">
                                            نمایش تقریبی مدت سپری‌شدهٔ بارداری
                                        </p>
                                    </div>

                                    <span className="text-sm font-bold text-[#62527A]">
                                        {formatNumber(
                                            Math.round(pregnancyInfo.progress)
                                        )}٪
                                    </span>
                                </div>

                                <div className="h-3 overflow-hidden rounded-full bg-[#F0ECF5]">
                                    <div
                                        className="h-full rounded-full bg-[#62527A] transition-all"
                                        style={{
                                            width: `${pregnancyInfo.progress}%`,
                                        }}
                                    />
                                </div>

                                <div className="mt-3 flex justify-between text-xs text-[#99929E]">
                                    <span>شروع بارداری</span>
                                    <span>هفتهٔ چهلم</span>
                                </div>
                            </div>
                        )}

                        {/* PERIOD CYCLE DETAILS */}

                        {hasPeriod && cycleInfo && (
                            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                <div className="rounded-2xl border border-[#F0E4E8] bg-[#F8EDF1] p-4">
                                    <p className="text-xs text-[#8D7B85]">
                                        تاریخ دورهٔ بعدی
                                    </p>
                                    <p className="mt-2 font-bold text-[#A16C82]">
                                        {formatDate(cycleInfo.nextPeriod)}
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-[#EEEAF0] bg-white p-4">
                                    <p className="text-xs text-[#99929E]">
                                        تخمک‌گذاری تخمینی
                                    </p>
                                    <p className="mt-2 font-bold text-[#62527A]">
                                        {formatDate(cycleInfo.ovulationDate)}
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-[#EEEAF0] bg-white p-4">
                                    <p className="text-xs text-[#99929E]">
                                        دورهٔ باروری تخمینی
                                    </p>
                                    <p className="mt-2 font-bold text-[#668873]">
                                        {formatDate(cycleInfo.fertileStart)}
                                    </p>
                                    <p className="mt-1 text-xs text-[#99929E]">
                                        تا {formatDate(cycleInfo.fertileEnd)}
                                    </p>
                                </div>
                            </div>
                        )}
                    </section>
                )}

                {/* DYNAMIC CARE SECTION */}

                {profile.statuses.length > 0 && (
                    <section className="mb-8 rounded-[26px] border border-[#EEEAF0] bg-white p-5 shadow-sm sm:p-7">
                        <SectionTitle
                            title="مراقبت‌های مربوط به شما"
                            description="مراقبت‌ها و پیگیری‌های متناسب با وضعیت فعلی شما"
                            icon={HeartPulse}
                        />

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                            {hasPregnancy && (
                                <QuickLink
                                    title="معاینات بارداری"
                                    description="پیگیری معاینات و مراقبت‌های دوران بارداری"
                                    href="/dashboard/pregnancy-care"
                                    icon={Stethoscope}
                                    color="#62527A"
                                    background="#F0ECF5"
                                />
                            )}

                            {hasPregnancy && (
                                <QuickLink
                                    title="پیگیری حرکات طفل"
                                    description="ثبت و بررسی حرکات جنین"
                                    href="/calculators/fetal-movement"
                                    icon={Footprints}
                                    color="#A16C82"
                                    background="#F8EDF1"
                                />
                            )}

                            {hasPregnancy && (
                                <QuickLink
                                    title="پیگیری وزن"
                                    description="بررسی تغییرات وزن مادر"
                                    href="/calculators/weight-tracker"
                                    icon={Scale}
                                    color="#668873"
                                    background="#EDF3EE"
                                />
                            )}

                            {hasPregnancy && (
                                <QuickLink
                                    title="انقباضات رحم"
                                    description="ثبت فاصله و مدت انقباضات"
                                    href="/calculators/contractions"
                                    icon={Clock3}
                                    color="#8A7048"
                                    background="#F6F0E5"
                                />
                            )}

                            {hasBreastfeeding && (
                                <QuickLink
                                    title="ثبت شیردهی"
                                    description="ثبت زمان و دفعات شیردهی"
                                    href="/dashboard/breastfeeding"
                                    icon={HeartHandshake}
                                    color="#668873"
                                    background="#EDF3EE"
                                />
                            )}

                            {hasBreastfeeding && (
                                <QuickLink
                                    title="پیگیری مصرف آب"
                                    description="توجه به نوشیدن آب کافی"
                                    href="/calculators/water-tracker"
                                    icon={Droplets}
                                    color="#62527A"
                                    background="#F0ECF5"
                                />
                            )}

                            {hasPostpartum && (
                                <QuickLink
                                    title="صحت مادر"
                                    description="پیگیری مراقبت‌های پس از ولادت"
                                    href="/mother-health"
                                    icon={HeartPulse}
                                    color="#A16C82"
                                    background="#F8EDF1"
                                />
                            )}

                            {hasPostpartum && (
                                <QuickLink
                                    title="مراقبت از زخم ولادت"
                                    description="آموزش مراقبت پس از ولادت طبیعی یا سزارین"
                                    href="/mother-health"
                                    icon={ShieldCheck}
                                    color="#62527A"
                                    background="#F0ECF5"
                                />
                            )}

                            {hasBabyRelatedStatus && (
                                <QuickLink
                                    title="مراقبت از نوزاد"
                                    description="آموزش مراقبت و نگهداری از نوزاد"
                                    href="/newborn-care"
                                    icon={Baby}
                                    color="#668873"
                                    background="#EDF3EE"
                                />
                            )}

                            {hasBabyRelatedStatus && (
                                <QuickLink
                                    title="تقویم واکسین طفل"
                                    description="پیگیری واکسین‌های طفل"
                                    href="/calculators/vaccination"
                                    icon={Syringe}
                                    color="#62527A"
                                    background="#F0ECF5"
                                />
                            )}

                            {hasBaby && (
                                <QuickLink
                                    title="رشد و وزن طفل"
                                    description="پیگیری رشد و تغییرات وزن طفل"
                                    href="/newborn-care"
                                    icon={Activity}
                                    color="#668873"
                                    background="#EDF3EE"
                                />
                            )}

                            {(hasPeriod || hasPlanning) && (
                                <QuickLink
                                    title="پیگیری قاعدگی"
                                    description="ثبت دوره و مشاهدهٔ تاریخ‌ها"
                                    href="/calculators/period"
                                    icon={Flower2}
                                    color="#A16C82"
                                    background="#F8EDF1"
                                />
                            )}

                            {hasPlanning && (
                                <QuickLink
                                    title="آمادگی برای بارداری"
                                    description="آموزش و مراقبت‌های پیش از بارداری"
                                    href="/pregnancy-readiness"
                                    icon={CalendarHeart}
                                    color="#8A7048"
                                    background="#F6F0E5"
                                />
                            )}
                        </div>
                    </section>
                )}

                {/* DYNAMIC EDUCATION */}

                {educationItems.length > 0 && (
                    <section className="mb-8">
                        <SectionTitle
                            title="آموزش‌های مناسب وضعیت شما"
                            description="موضوعات آموزشی مرتبط با مرحلهٔ فعلی شما"
                            icon={GraduationCap}
                        />

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {educationItems.map((item) => (
                                <EducationCard
                                    key={item.title}
                                    {...item}
                                />
                            ))}
                        </div>

                        <Link
                            href="/library"
                            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-[#E8E2EB] bg-white px-4 py-3 text-sm font-semibold text-[#62527A] transition hover:bg-[#F7F4FA]"
                        >
                            مشاهدهٔ تمام مطالب آموزشی
                            <ChevronLeft size={17} />
                        </Link>
                    </section>
                )}

                {/* CALENDAR */}

                <section className="mb-8 rounded-[26px] border border-[#EEEAF0] bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <SectionTitle
                            title={
                                profile.statuses.length > 0
                                    ? "تقویم اختصاصی شما"
                                    : "تقویم شخصی"
                            }
                            description="روزها را انتخاب کنید و معلومات همان روز را ببینید."
                            icon={CalendarDays}
                        />

                        <button
                            type="button"
                            onClick={goToToday}
                            className="w-fit rounded-xl border border-[#E8E2EB] px-4 py-2 text-xs font-semibold text-[#62527A] transition hover:bg-[#F7F4FA]"
                        >
                            رفتن به امروز
                        </button>
                    </div>

                    {/* MONTH */}

                    <div className="mb-5 flex items-center justify-between rounded-2xl bg-[#F7F4FA] px-4 py-3">
                        <button
                            type="button"
                            onClick={() => changeMonth(-1)}
                            aria-label="ماه قبلی"
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#62527A] transition hover:bg-[#EEE8F4]"
                        >
                            <ChevronRight size={20} />
                        </button>

                        <h3 className="font-bold text-[#302B36]">
                            {monthTitle}
                        </h3>

                        <button
                            type="button"
                            onClick={() => changeMonth(1)}
                            aria-label="ماه بعدی"
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#62527A] transition hover:bg-[#EEE8F4]"
                        >
                            <ChevronLeft size={20} />
                        </button>
                    </div>

                    {/* WEEKDAYS */}

                    <div className="mb-2 grid grid-cols-7 gap-1 sm:gap-2">
                        {[
                            "شنبه",
                            "یک‌شنبه",
                            "دوشنبه",
                            "سه‌شنبه",
                            "چهارشنبه",
                            "پنج‌شنبه",
                            "جمعه",
                        ].map((day) => (
                            <div
                                key={day}
                                className="py-2 text-center text-[10px] font-semibold text-[#99929E] sm:text-xs"
                            >
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* DAYS */}

                    <div className="grid grid-cols-7 gap-1 sm:gap-2">
                        {calendarDays.map((date, index) => {
                            if (!date) {
                                return (
                                    <div
                                        key={`empty-${index}`}
                                        className="min-h-[52px] sm:min-h-[76px]"
                                    />
                                );
                            }

                            const key = toDateKey(date);
                            const isToday = key === todayKey;
                            const isSelected = key === selectedDate;
                            const hasNote = Boolean(notes[key]);

                            const hasPregnancy =
                                profile.statuses.includes("pregnant") &&
                                Boolean(
                                    getPregnancyInfo(
                                        profile.pregnancyDueDate,
                                        date
                                    )
                                );

                            const hasBabyEvent =
                                hasBabyRelatedStatus &&
                                Boolean(
                                    getBabyAge(
                                        profile.babyBirthDate,
                                        date
                                    )
                                );

                            const hasPeriodEvent =
                                (hasPeriod || hasPlanning) &&
                                Boolean(
                                    getCycleInfo(
                                        profile.lastPeriodDate,
                                        profile.cycleLength,
                                        date
                                    )
                                );

                            return (
                                <button
                                    type="button"
                                    key={key}
                                    onClick={() => setSelectedDate(key)}
                                    aria-label={formatDate(date)}
                                    aria-pressed={isSelected}
                                    className={`relative flex min-h-[52px] flex-col items-center justify-center rounded-xl border p-1 transition sm:min-h-[76px] sm:rounded-2xl ${isSelected
                                            ? "border-[#62527A] bg-[#F0ECF5] ring-2 ring-[#62527A]/10"
                                            : isToday
                                                ? "border-[#AFA0C8] bg-[#FBF9F6]"
                                                : "border-transparent bg-[#FBFAFC] hover:border-[#E5DDEC] hover:bg-[#F7F4FA]"
                                        }`}
                                >
                                    <span
                                        className={`text-sm font-semibold sm:text-base ${isSelected
                                                ? "text-[#62527A]"
                                                : "text-[#302B36]"
                                            }`}
                                    >
                                        {formatNumber(date.getDate())}
                                    </span>

                                    <div className="mt-1 flex items-center gap-1">
                                        {hasPregnancy && (
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#62527A]" />
                                        )}

                                        {hasBabyEvent && (
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#668873]" />
                                        )}

                                        {hasPeriodEvent && (
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#A16C82]" />
                                        )}

                                        {hasNote && (
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#D1A85A]" />
                                        )}
                                    </div>

                                    {isToday && (
                                        <span className="mt-1 text-[8px] font-semibold text-[#62527A] sm:text-[10px]">
                                            امروز
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* LEGEND */}

                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#F0ECF2] pt-4">
                        {hasPregnancy && (
                            <div className="flex items-center gap-2 text-xs text-[#88818E]">
                                <span className="h-2 w-2 rounded-full bg-[#62527A]" />
                                بارداری
                            </div>
                        )}

                        {hasBabyRelatedStatus && (
                            <div className="flex items-center gap-2 text-xs text-[#88818E]">
                                <span className="h-2 w-2 rounded-full bg-[#668873]" />
                                طفل و شیردهی
                            </div>
                        )}

                        {(hasPeriod || hasPlanning) && (
                            <div className="flex items-center gap-2 text-xs text-[#88818E]">
                                <span className="h-2 w-2 rounded-full bg-[#A16C82]" />
                                قاعدگی
                            </div>
                        )}

                        <div className="flex items-center gap-2 text-xs text-[#88818E]">
                            <span className="h-2 w-2 rounded-full bg-[#D1A85A]" />
                            یادداشت
                        </div>
                    </div>

                    {/* SELECTED DATE */}

                    <div className="mt-6 rounded-2xl border border-[#EEEAF0] bg-[#FBF9F6] p-4 sm:p-5">
                        <div className="mb-4 flex items-center justify-between gap-3">
                            <div>
                                <p className="text-xs text-[#99929E]">
                                    جزئیات روز انتخاب‌شده
                                </p>

                                <h3 className="mt-1 font-bold text-[#302B36]">
                                    {formatDate(selectedDateObject)}
                                </h3>
                            </div>

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#62527A]">
                                <CalendarCheck size={21} />
                            </div>
                        </div>

                        {selectedDateEvents.length > 0 ? (
                            <div className="space-y-3">
                                {selectedDateEvents.map((event, index) => {
                                    const Icon = event.icon;

                                    return (
                                        <div
                                            key={`${event.title}-${index}`}
                                            className="flex items-start gap-3 rounded-xl bg-white p-3"
                                        >
                                            <div
                                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                                                style={{
                                                    background: `${event.color}15`,
                                                    color: event.color,
                                                }}
                                            >
                                                <Icon size={18} />
                                            </div>

                                            <div>
                                                <h4 className="text-sm font-bold text-[#302B36]">
                                                    {event.title}
                                                </h4>

                                                <p className="mt-1 text-xs leading-6 text-[#88818E]">
                                                    {event.description}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="rounded-xl bg-white p-5 text-center">
                                <CalendarDays
                                    size={25}
                                    className="mx-auto text-[#AFA0C8]"
                                />

                                <p className="mt-2 text-sm font-semibold text-[#62527A]">
                                    برای این روز برنامه‌ای ثبت نشده است.
                                </p>

                                <p className="mt-1 text-xs text-[#99929E]">
                                    می‌توانید یادداشت یا فعالیت روزانهٔ خود را اضافه کنید.
                                </p>
                            </div>
                        )}

                        {/* DAILY NOTE */}

                        <div className="mt-5 border-t border-[#EEEAF0] pt-5">
                            <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#302B36]">
                                <NotebookPen
                                    size={17}
                                    className="text-[#62527A]"
                                />
                                یادداشت روزانه
                            </label>

                            <textarea
                                value={noteText}
                                onChange={(e) => {
                                    setNoteText(e.target.value);
                                    setNoteSaved(false);
                                }}
                                rows={3}
                                placeholder="یادداشت، پرسش یا فعالیت این روز را بنویسید..."
                                className="w-full resize-none rounded-xl border border-[#E8E2EB] bg-white px-4 py-3 text-sm leading-6 text-[#302B36] outline-none transition placeholder:text-[#B1AAB5] focus:border-[#AFA0C8] focus:ring-2 focus:ring-[#AFA0C8]/20"
                            />

                            <div className="mt-3 flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={saveNote}
                                    disabled={!noteText.trim()}
                                    className="flex items-center gap-2 rounded-xl bg-[#62527A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#514266] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <Save size={16} />
                                    ذخیرهٔ یادداشت
                                </button>

                                {notes[selectedDate] && (
                                    <button
                                        type="button"
                                        onClick={removeNote}
                                        className="flex items-center gap-2 rounded-xl border border-[#E8E2EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#A16C82] transition hover:bg-[#F8EDF1]"
                                    >
                                        <Trash2 size={16} />
                                        حذف یادداشت
                                    </button>
                                )}

                                {noteSaved && (
                                    <span className="flex items-center gap-1 text-xs font-semibold text-[#668873]">
                                        <CheckCircle2 size={15} />
                                        یادداشت ذخیره شد
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* QUICK LINKS */}

                {profile.statuses.length > 0 && (
                    <section className="mb-8">
                        <SectionTitle
                            title="دسترسی سریع"
                            description="ابزارها و صفحه‌های مرتبط با وضعیت انتخاب‌شده"
                            icon={Sparkles}
                        />

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {quickLinks.map((item) => (
                                <QuickLink
                                    key={`${item.href}-${item.title}`}
                                    {...item}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {/* GENERAL TOOLS */}

                <section className="mb-8">
                    <SectionTitle
                        title="ابزارهای عمومی مادر"
                        description="ابزارهایی که در هر مرحله می‌توانید از آن‌ها استفاده کنید."
                        icon={Activity}
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        <QuickLink
                            title="محاسبه‌گر BMI"
                            description="محاسبه شاخص تودهٔ بدنی"
                            href="/calculators/bmi"
                            icon={Activity}
                            color="#62527A"
                            background="#F0ECF5"
                        />

                        <QuickLink
                            title="پیگیری مصرف آب"
                            description="ثبت میزان آب نوشیده‌شده"
                            href="/calculators/water-tracker"
                            icon={Droplets}
                            color="#668873"
                            background="#EDF3EE"
                        />

                        <QuickLink
                            title="کتابخانهٔ مادر"
                            description="مطالعهٔ منابع آموزشی"
                            href="/library"
                            icon={BookOpen}
                            color="#A16C82"
                            background="#F8EDF1"
                        />
                    </div>
                </section>

                {/* PERIOD NOTICE */}

                {hasPeriod && estimatedNextPeriod && (
                    <section className="mb-8 rounded-2xl border border-[#F0E4E8] bg-[#F8EDF1] p-5">
                        <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#A16C82]">
                                <Flower2 size={21} />
                            </div>

                            <div>
                                <h3 className="font-bold text-[#302B36]">
                                    تاریخ تخمینی دورهٔ بعدی
                                </h3>

                                <p className="mt-2 text-sm text-[#786A73]">
                                    {formatDate(estimatedNextPeriod)}
                                </p>

                                <p className="mt-2 text-xs leading-6 text-[#8D7B85]">
                                    این تاریخ بر اساس طول دورهٔ ثبت‌شده محاسبه شده
                                    و قطعی نیست. تغییرات طبیعی در زمان قاعدگی ممکن است.
                                </p>
                            </div>
                        </div>
                    </section>
                )}

                {/* PLANNING NOTICE */}

                {hasPlanning && cycleInfo && (
                    <section className="mb-8 rounded-2xl border border-[#E8E0D1] bg-[#F6F0E5] p-5">
                        <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#8A7048]">
                                <CalendarHeart size={21} />
                            </div>

                            <div>
                                <h3 className="font-bold text-[#302B36]">
                                    زمان باروری تخمینی
                                </h3>

                                <p className="mt-2 text-sm text-[#8A7048]">
                                    از {formatDate(cycleInfo.fertileStart)} تا{" "}
                                    {formatDate(cycleInfo.fertileEnd)}
                                </p>

                                <p className="mt-2 text-xs leading-6 text-[#8D806D]">
                                    این محاسبه تنها یک تخمین تقویمی است.
                                    زمان تخمک‌گذاری می‌تواند از یک دوره تا دورهٔ دیگر تغییر کند.
                                </p>
                            </div>
                        </div>
                    </section>
                )}

                {/* SAFETY NOTE */}

                <section className="rounded-2xl border border-[#E8E2EB] bg-white p-5">
                    <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A]">
                            <ShieldCheck size={21} />
                        </div>

                        <div>
                            <h3 className="font-bold text-[#302B36]">
                                یادآوری مهم دربارهٔ صحت
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-[#88818E]">
                                معلومات و محاسبات این داشبورد برای آموزش و پیگیری
                                شخصی است و جای معاینه یا مشورهٔ داکتر و قابله را
                                نمی‌گیرد. در صورت خون‌ریزی شدید، درد شدید، سردردی
                                شدید، تاری دید، تنگی نفس، تب شدید یا کاهش حرکات
                                طفل در دوران بارداری، فوراً به مرکز صحی مراجعه کنید.
                            </p>
                        </div>
                    </div>
                </section>

                {/* FOOTER */}

                <div className="mt-8 text-center">
                    <p className="text-xs text-[#A49CA8]">
                        مادر؛ همراه شما در مسیر مراقبت از مادر و طفل
                    </p>
                </div>
            </div>
        </main>
    );
}
