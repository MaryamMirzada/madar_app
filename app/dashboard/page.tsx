
"use client";

import {
    useEffect,
    useMemo,
    useState,
    type ElementType,
    type FormEvent,
} from "react";
import Link from "next/link";
import {
    Activity,
    Baby,
    CalendarDays,
    Bell,
    BookOpen,
    Heart,
    HeartPulse,
    ArrowLeft,
    Clock3,
    Stethoscope,
    Sparkles,
    Droplets,
    ShieldCheck,
    RefreshCw,
    Sun,
    ChevronLeft,
    ChevronRight,
    CalendarCheck,
    ClipboardCheck,
    Utensils,
    Moon,
    Settings,
    CircleCheck,
    AlertCircle,
    Plus,
    Trash2,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import PregnancyCalculator from "@/components/calculator/PregnancyCalculator";

/* ----------------------------------
   Types
---------------------------------- */

type HealthProfile = {
    statuses: string[];
    savedAt?: string;
    unlockAt?: string;
    details: {
        lastPeriod?: string;
        cycleLength?: string;
        birthDate?: string;
        babyBirthDate?: string;
        babySex?: string;
        babyWeight?: string;
        babyHeight?: string;
        feedingType?: string;
    };
};

type Task = {
    icon: ElementType;
    title: string;
    description: string;
};

const STORAGE_KEY = "madar-health-profile";

const weekdays = [
    "شنبه",
    "یکشنبه",
    "دوشنبه",
    "سه‌شنبه",
    "چهارشنبه",
    "پنجشنبه",
    "جمعه",
];

/* ----------------------------------
   Date Helpers
---------------------------------- */

function parseDate(value?: string) {
    if (!value) return null;

    const parts = value.split("-").map(Number);

    if (parts.length !== 3 || parts.some(Number.isNaN)) {
        return null;
    }

    const date = new Date(
        parts[0],
        parts[1] - 1,
        parts[2]
    );

    if (
        date.getFullYear() !== parts[0] ||
        date.getMonth() !== parts[1] - 1 ||
        date.getDate() !== parts[2]
    ) {
        return null;
    }

    return date;
}

function dateDifference(first: Date, second: Date) {
    const firstUTC = Date.UTC(
        first.getFullYear(),
        first.getMonth(),
        first.getDate()
    );

    const secondUTC = Date.UTC(
        second.getFullYear(),
        second.getMonth(),
        second.getDate()
    );

    return Math.floor(
        (secondUTC - firstUTC) / 86400000
    );
}

function formatDate(date: Date) {
    return date.toLocaleDateString("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function formatNumber(number: number) {
    return new Intl.NumberFormat("fa-AF").format(number);
}

function calculatePregnancy(
    lastPeriod?: string,
    today = new Date()
) {
    const lmp = parseDate(lastPeriod);

    if (!lmp) return null;

    const daysPassed = dateDifference(lmp, today);

    if (daysPassed < 0 || daysPassed > 315) {
        return null;
    }

    const weeks = Math.floor(daysPassed / 7);
    const remainingDays = daysPassed % 7;

    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280);

    return {
        weeks,
        remainingDays,
        daysPassed,
        dueDate,
        daysRemaining: dateDifference(today, dueDate),
        progress: Math.min(
            (daysPassed / 280) * 100,
            100
        ),
    };
}

function getStage(week: number) {
    if (week < 14) return "سه‌ماهه اول";
    if (week < 28) return "سه‌ماهه دوم";
    return "سه‌ماهه سوم";
}

function getBabyDescription(week: number) {
    if (week < 14) {
        return {
            title: "مرحله شکل‌گیری و رشد اولیه",
            description:
                "در این مرحله اندام‌های اصلی کودک در حال شکل‌گیری هستند. تغذیه متوازن، مصرف مکمل‌های تجویزشده و مراقبت‌های منظم صحی اهمیت دارند.",
        };
    }

    if (week < 28) {
        return {
            title: "مرحله رشد و تکامل کودک",
            description:
                "کودک به رشد خود ادامه می‌دهد و تغییرات بدن مادر نیز بیشتر احساس می‌شود. معاینات منظم و توجه به توصیه‌های کارمند صحی را ادامه دهید.",
        };
    }

    return {
        title: "مرحله آمادگی برای ولادت",
        description:
            "کودک به مراحل پایانی رشد نزدیک می‌شود. برای ولادت در مرکز صحی، وسیله انتقال و فرد همراه خود برنامه‌ریزی کنید.",
    };
}

function getCareTasks(week: number): Task[] {
    const tasks: Task[] = [
        {
            icon: Stethoscope,
            title: "معاینات صحی",
            description:
                "معاینات دوران بارداری را طبق برنامه کارمند صحی انجام دهید و نتایج بررسی‌ها را نگهداری کنید.",
        },
        {
            icon: Utensils,
            title: "تغذیه متوازن",
            description:
                "از غذاهای متنوع و مغذی استفاده کنید و درباره نیازهای غذایی خود با کارمند صحی مشوره کنید.",
        },
        {
            icon: Droplets,
            title: "نوشیدن آب کافی",
            description:
                "در طول روز آب کافی بنوشید و به نیاز بدن خود توجه داشته باشید.",
        },
        {
            icon: Moon,
            title: "استراحت و خواب",
            description:
                "برای استراحت کافی وقت اختصاص دهید و در صورت داشتن مشکل خواب با کارمند صحی صحبت کنید.",
        },
    ];

    if (week >= 20) {
        tasks.push({
            icon: Activity,
            title: "توجه به حرکات کودک",
            description:
                "با الگوی معمول حرکات کودک آشنا باشید. در صورت کاهش محسوس حرکات، فوراً کمک صحی دریافت کنید.",
        });
    }

    if (week >= 32) {
        tasks.push({
            icon: CalendarCheck,
            title: "برنامه‌ریزی برای ولادت",
            description:
                "مرکز صحی، وسیله انتقال، فرد همراه و وسایل ضروری مادر و کودک را از قبل مشخص کنید.",
        });
    }

    return tasks;
}

/* ----------------------------------
   Reusable Components
---------------------------------- */

function SectionHeading({
    title,
    description,
    icon: Icon,
}: {
    title: string;
    description?: string;
    icon?: ElementType;
}) {
    return (
        <div className="mb-5 flex items-start gap-3">
            {Icon && (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F2EEF6] text-[#62527A]">
                    <Icon size={21} />
                </div>
            )}

            <div>
                <h2 className="text-lg font-bold text-[#302B36] sm:text-xl">
                    {title}
                </h2>

                {description && (
                    <p className="mt-1 text-sm leading-7 text-[#817989]">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

function StatCard({
    icon: Icon,
    title,
    value,
    color = "purple",
}: {
    icon: ElementType;
    title: string;
    value: string;
    color?: "purple" | "green" | "cream";
}) {
    const colors = {
        purple: "bg-[#F2EEF6] text-[#62527A]",
        green: "bg-[#EAF1EB] text-[#688B70]",
        cream: "bg-[#F4F0E9] text-[#927D5F]",
    };

    return (
        <div className="min-w-0 rounded-2xl border border-[#EEE9F1] bg-white p-4 sm:p-5">
            <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${colors[color]}`}>
                <Icon size={21} />
            </div>

            <p className="text-xs leading-6 text-[#817989] sm:text-sm">
                {title}
            </p>

            <p className="mt-2 break-words text-base font-bold text-[#302B36] sm:text-lg">
                {value}
            </p>
        </div>
    );
}

function QuickCard({
    icon: Icon,
    title,
    description,
    href,
    color,
}: {
    icon: ElementType;
    title: string;
    description: string;
    href: string;
    color: string;
}) {
    return (
        <Link
            href={href}
            className="group flex min-w-0 flex-col rounded-2xl border border-[#EEE9F1] bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#AFA0C8] hover:shadow-md"
        >
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                <Icon size={22} className="text-[#62527A]" />
            </div>

            <h3 className="mt-4 font-bold text-[#302B36]">
                {title}
            </h3>

            <p className="mt-2 flex-1 text-sm leading-7 text-[#817989]">
                {description}
            </p>

            <div className="mt-4 flex justify-end text-[#62527A]">
                <ArrowLeft
                    size={18}
                    className="transition group-hover:-translate-x-1"
                />
            </div>
        </Link>
    );
}

/* ----------------------------------
   Pregnancy Calendar
---------------------------------- */

type PregnancyCalendarEvent = {
    id: string;
    date: string;
    title: string;
    time: string;
    type: "doctor" | "test" | "reminder" | "other";
    note?: string;
};

function dateKey(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function getWeekStart(date: Date) {
    const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    // هفته از شنبه آغاز می‌شود.
    result.setDate(result.getDate() - ((result.getDay() + 1) % 7));
    return result;
}

function PregnancyCalendar({
    today,
    lastPeriod,
    dueDate,
    currentWeek,
}: {
    today: Date;
    lastPeriod: string;
    dueDate: Date;
    currentWeek: number;
}) {
    const [month, setMonth] = useState(
        () => new Date(today.getFullYear(), today.getMonth(), 1)
    );
    const [view, setView] = useState<"month" | "week">("month");
    const [selectedDate, setSelectedDate] = useState(() => dateKey(today));
    const [events, setEvents] = useState<PregnancyCalendarEvent[]>([]);
    const [eventsLoaded, setEventsLoaded] = useState(false);
    const [title, setTitle] = useState("");
    const [time, setTime] = useState("09:00");
    const [eventType, setEventType] =
        useState<PregnancyCalendarEvent["type"]>("doctor");
    const [note, setNote] = useState("");

    const weekdays = [
        "شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه",
        "چهارشنبه", "پنجشنبه", "جمعه",
    ];

    const lmp = parseDate(lastPeriod);
    const monthStart = new Date(month.getFullYear(), month.getMonth(), 1);
    const daysInMonth = new Date(
        month.getFullYear(),
        month.getMonth() + 1,
        0
    ).getDate();
    const firstOffset = (monthStart.getDay() + 1) % 7;

    useEffect(() => {
        try {
            const saved = localStorage.getItem("madar-calendar-events");
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) setEvents(parsed);
            }
        } catch (error) {
            console.error("Could not load calendar events:", error);
        } finally {
            setEventsLoaded(true);
        }
    }, []);

    useEffect(() => {
        if (!eventsLoaded) return;
        try {
            localStorage.setItem(
                "madar-calendar-events",
                JSON.stringify(events)
            );
        } catch (error) {
            console.error("Could not save calendar events:", error);
        }
    }, [events, eventsLoaded]);

    const changeMonth = (amount: number) => {
        setMonth((previous) =>
            new Date(previous.getFullYear(), previous.getMonth() + amount, 1)
        );
    };

    const visibleDays = useMemo(() => {
        if (view === "week") {
            const selected = parseDate(selectedDate) || today;
            const start = getWeekStart(selected);
            return Array.from({ length: 7 }, (_, index) => {
                const date = new Date(start);
                date.setDate(start.getDate() + index);
                return date;
            });
        }

        return Array.from({ length: firstOffset + daysInMonth }, (_, index) => {
            if (index < firstOffset) return null;
            return new Date(
                month.getFullYear(),
                month.getMonth(),
                index - firstOffset + 1
            );
        });
    }, [view, selectedDate, today, firstOffset, daysInMonth, month]);

    const selectedEvents = events
        .filter((event) => event.date === selectedDate)
        .sort((a, b) => a.time.localeCompare(b.time));

    const eventTypeLabels: Record<PregnancyCalendarEvent["type"], string> = {
        doctor: "ملاقات داکتر",
        test: "آزمایش و معاینه",
        reminder: "یادآوری",
        other: "مورد دیگر",
    };

    const eventTypeColors: Record<PregnancyCalendarEvent["type"], string> = {
        doctor: "bg-[#62527A]",
        test: "bg-[#9EB7A5]",
        reminder: "bg-[#C9A46A]",
        other: "bg-[#AFA0C8]",
    };

    const addEvent = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!title.trim()) return;

        const newEvent: PregnancyCalendarEvent = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            date: selectedDate,
            title: title.trim(),
            time,
            type: eventType,
            note: note.trim(),
        };

        setEvents((previous) => [...previous, newEvent]);
        setTitle("");
        setTime("09:00");
        setEventType("doctor");
        setNote("");
    };

    const removeEvent = (id: string) => {
        setEvents((previous) => previous.filter((event) => event.id !== id));
    };

    const isSameDay = (a: Date, b: Date) =>
        dateKey(a) === dateKey(b);

    const getGestationWeek = (date: Date) => {
        if (!lmp) return null;
        const passed = dateDifference(lmp, date);
        if (passed < 0 || passed > 315) return null;
        return Math.floor(passed / 7) + 1;
    };

    const selectedDateObject = parseDate(selectedDate) || today;

    return (
        <section className="min-w-0 overflow-hidden rounded-3xl border border-[#EEE9F1] bg-white shadow-sm">
            <div className="border-b border-[#EEE9F1] bg-[#FBF9F6] p-4 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <SectionHeading
                        title="تقویم بارداری من"
                        description={`هفته فعلی بارداری: ${formatNumber(currentWeek)} · برنامه معاینات، آزمایش‌ها و یادآوری‌های خود را تنظیم کنید.`}
                        icon={CalendarDays}
                    />

                    <div className="flex items-center justify-between gap-2 rounded-xl border border-[#EEE9F1] bg-white p-1.5">
                        <button
                            type="button"
                            onClick={() => changeMonth(-1)}
                            aria-label="ماه قبلی"
                            className="rounded-lg p-2 text-[#62527A] hover:bg-[#F2EEF6]"
                        >
                            <ChevronRight size={19} />
                        </button>
                        <span className="min-w-[145px] text-center text-sm font-bold text-[#302B36]">
                            {month.toLocaleDateString("fa-AF", {
                                year: "numeric",
                                month: "long",
                            })}
                        </span>
                        <button
                            type="button"
                            onClick={() => changeMonth(1)}
                            aria-label="ماه بعدی"
                            className="rounded-lg p-2 text-[#62527A] hover:bg-[#F2EEF6]"
                        >
                            <ChevronLeft size={19} />
                        </button>
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex rounded-xl bg-[#F2EEF6] p-1">
                        <button
                            type="button"
                            onClick={() => setView("month")}
                            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                                view === "month"
                                    ? "bg-white text-[#62527A] shadow-sm"
                                    : "text-[#817989]"
                            }`}
                        >
                            ماه
                        </button>
                        <button
                            type="button"
                            onClick={() => setView("week")}
                            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                                view === "week"
                                    ? "bg-white text-[#62527A] shadow-sm"
                                    : "text-[#817989]"
                            }`}
                        >
                            هفته
                        </button>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            setMonth(new Date(today.getFullYear(), today.getMonth(), 1));
                            setSelectedDate(dateKey(today));
                        }}
                        className="rounded-lg border border-[#DCD4E5] px-3 py-2 text-xs font-bold text-[#62527A] hover:bg-white"
                    >
                        رفتن به امروز
                    </button>
                </div>
            </div>

            <div className="p-3 sm:p-6">
                <div className="mb-2 grid grid-cols-7 gap-1 sm:gap-2">
                    {weekdays.map((day) => (
                        <div
                            key={day}
                            className="py-2 text-center text-[10px] font-bold text-[#9A91A0] sm:text-xs"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-1 sm:gap-2">
                    {visibleDays.map((date, index) => {
                        if (!date) {
                            return <div key={`blank-${index}`} className="min-h-[64px] sm:min-h-[100px]" />;
                        }

                        const key = dateKey(date);
                        const isToday = isSameDay(date, today);
                        const isSelected = key === selectedDate;
                        const isDue = isSameDay(date, dueDate);
                        const week = getGestationWeek(date);
                        const dayEvents = events.filter((event) => event.date === key);

                        return (
                            <button
                                key={key}
                                type="button"
                                onClick={() => {
                                    setSelectedDate(key);
                                    setMonth(new Date(date.getFullYear(), date.getMonth(), 1));
                                }}
                                className={`relative flex min-h-[64px] min-w-0 flex-col items-center rounded-xl border p-1.5 text-center transition sm:min-h-[100px] sm:p-2 ${
                                    isSelected
                                        ? "border-[#62527A] bg-[#F2EEF6] ring-1 ring-[#62527A]"
                                        : isToday
                                            ? "border-[#AFA0C8] bg-[#FBF9F6]"
                                            : "border-[#EEE9F1] bg-white hover:border-[#AFA0C8] hover:bg-[#FBF9F6]"
                                }`}
                            >
                                <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold sm:h-8 sm:w-8 sm:text-sm ${
                                    isToday
                                        ? "bg-[#62527A] text-white"
                                        : isDue
                                            ? "bg-[#9EB7A5] text-white"
                                            : "text-[#302B36]"
                                }`}>
                                    {new Intl.NumberFormat("fa-AF").format(date.getDate())}
                                </span>
                                {week !== null && (
                                    <span className="mt-1 hidden text-[9px] text-[#817989] sm:block">
                                        هفته {new Intl.NumberFormat("fa-AF").format(week)}
                                    </span>
                                )}
                                {isDue && (
                                    <span className="mt-1 text-[8px] font-bold text-[#52765E] sm:text-[10px]">
                                        ولادت
                                    </span>
                                )}
                                {dayEvents.length > 0 && (
                                    <div className="mt-1 flex max-w-full flex-wrap justify-center gap-1">
                                        {dayEvents.slice(0, 3).map((event) => (
                                            <span
                                                key={event.id}
                                                className={`h-1.5 w-1.5 rounded-full ${eventTypeColors[event.type]}`}
                                            />
                                        ))}
                                    </div>
                                )}
                                {isToday && (
                                    <span className="mt-1 text-[8px] font-semibold text-[#62527A]">
                                        امروز
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#EEE9F1] pt-4 text-[11px] text-[#817989]">
                    <span className="flex items-center gap-2">
                        <i className="h-2.5 w-2.5 rounded-full bg-[#62527A]" /> امروز
                    </span>
                    <span className="flex items-center gap-2">
                        <i className="h-2.5 w-2.5 rounded-full bg-[#9EB7A5]" /> تاریخ احتمالی ولادت
                    </span>
                    <span className="flex items-center gap-2">
                        <i className="h-2.5 w-2.5 rounded-full bg-[#62527A]" /> ملاقات داکتر
                    </span>
                    <span className="flex items-center gap-2">
                        <i className="h-2.5 w-2.5 rounded-full bg-[#9EB7A5]" /> آزمایش
                    </span>
                    <span className="flex items-center gap-2">
                        <i className="h-2.5 w-2.5 rounded-full bg-[#C9A46A]" /> یادآوری
                    </span>
                </div>

                <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
                    <div className="rounded-2xl bg-[#FBF9F6] p-4 sm:p-5">
                        <div className="mb-4 flex items-center gap-2">
                            <CalendarCheck size={19} className="text-[#62527A]" />
                            <div>
                                <h3 className="font-bold text-[#302B36]">برنامه روز انتخاب‌شده</h3>
                                <p className="mt-1 text-xs text-[#817989]">
                                    {selectedDateObject.toLocaleDateString("fa-AF", {
                                        weekday: "long",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </p>
                            </div>
                        </div>

                        {selectedEvents.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-[#DCD4E5] bg-white p-5 text-center">
                                <CalendarDays className="mx-auto text-[#AFA0C8]" size={25} />
                                <p className="mt-2 text-sm font-semibold text-[#62527A]">
                                    برای این روز برنامه‌ای ثبت نشده است.
                                </p>
                                <p className="mt-1 text-xs leading-6 text-[#9A91A0]">
                                    می‌توانید ملاقات داکتر یا یادآوری خود را اضافه کنید.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {selectedEvents.map((event) => (
                                    <div key={event.id} className="flex items-start gap-3 rounded-xl border border-[#EEE9F1] bg-white p-3">
                                        <span className={`mt-1 h-3 w-3 shrink-0 rounded-full ${eventTypeColors[event.type]}`} />
                                        <div className="min-w-0 flex-1">
                                            <p className="break-words text-sm font-bold text-[#302B36]">{event.title}</p>
                                            <p className="mt-1 text-xs text-[#817989]">
                                                {event.time} · {eventTypeLabels[event.type]}
                                            </p>
                                            {event.note && (
                                                <p className="mt-2 text-xs leading-6 text-[#817989]">{event.note}</p>
                                            )}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => removeEvent(event.id)}
                                            aria-label="حذف برنامه"
                                            className="rounded-lg p-2 text-[#A36D72] hover:bg-[#FAEEEE]"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <form onSubmit={addEvent} className="rounded-2xl border border-[#EEE9F1] p-4 sm:p-5">
                        <div className="mb-4 flex items-center gap-2">
                            <Plus size={19} className="text-[#62527A]" />
                            <h3 className="font-bold text-[#302B36]">افزودن برنامه جدید</h3>
                        </div>

                        <label className="mb-2 block text-xs font-semibold text-[#625B69]">
                            عنوان برنامه
                        </label>
                        <input
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            required
                            placeholder="مثلاً معاینه هفته ۲۰"
                            className="mb-3 w-full rounded-xl border border-[#E6E0EA] bg-white px-3 py-3 text-sm text-[#302B36] outline-none focus:border-[#AFA0C8]"
                        />

                        <div className="mb-3 grid grid-cols-2 gap-3">
                            <div>
                                <label className="mb-2 block text-xs font-semibold text-[#625B69]">نوع برنامه</label>
                                <select
                                    value={eventType}
                                    onChange={(event) => setEventType(event.target.value as PregnancyCalendarEvent["type"])}
                                    className="w-full rounded-xl border border-[#E6E0EA] bg-white px-2 py-3 text-xs text-[#302B36] outline-none focus:border-[#AFA0C8]"
                                >
                                    <option value="doctor">ملاقات داکتر</option>
                                    <option value="test">آزمایش و معاینه</option>
                                    <option value="reminder">یادآوری</option>
                                    <option value="other">مورد دیگر</option>
                                </select>
                            </div>
                            <div>
                                <label className="mb-2 block text-xs font-semibold text-[#625B69]">ساعت</label>
                                <input
                                    type="time"
                                    value={time}
                                    onChange={(event) => setTime(event.target.value)}
                                    className="w-full rounded-xl border border-[#E6E0EA] bg-white px-2 py-3 text-xs text-[#302B36] outline-none focus:border-[#AFA0C8]"
                                />
                            </div>
                        </div>

                        <label className="mb-2 block text-xs font-semibold text-[#625B69]">یادداشت (اختیاری)</label>
                        <textarea
                            value={note}
                            onChange={(event) => setNote(event.target.value)}
                            rows={2}
                            placeholder="جزئیات یا نکته‌ای که باید به یاد داشته باشید..."
                            className="mb-4 w-full resize-y rounded-xl border border-[#E6E0EA] bg-white px-3 py-3 text-sm text-[#302B36] outline-none focus:border-[#AFA0C8]"
                        />

                        <button
                            type="submit"
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#514263]"
                        >
                            <Plus size={17} />
                            ثبت برنامه در تقویم
                        </button>
                        <p className="mt-3 text-[10px] leading-5 text-[#9A91A0]">
                            برنامه‌ها فعلاً در همین مرورگر ذخیره می‌شوند و با حساب کاربری یا دستگاه دیگر همگام نیستند.
                        </p>
                    </form>
                </div>

                <div className="mt-5 rounded-xl bg-[#EAF1EB] p-4">
                    <p className="text-xs leading-7 text-[#52765E]">
                        هفته بارداری و تاریخ احتمالی ولادت بر اساس تاریخ آخرین عادت ماهوار محاسبه می‌شود. این تاریخ‌ها تخمینی هستند؛ زمان معاینات و بررسی‌های لازم را با کارمند صحی خود تأیید کنید.
                    </p>
                    
                </div>
            </div>
        </section>
    );
}

/* ----------------------------------
   Dashboard
---------------------------------- */

export default function DashboardPage() {
    const [profile, setProfile] =
        useState<HealthProfile | null>(null);

    const [motherName, setMotherName] =
        useState("مادر عزیز");

    const [loaded, setLoaded] = useState(false);
    const [today, setToday] = useState(new Date());

    /* ----------------------------------
       Load Supabase + Health Profile
    ---------------------------------- */

    useEffect(() => {
        const supabase = createClient();

        let active = true;

        const loadMotherName = async () => {
            try {
                const {
                    data: { user },
                    error: authError,
                } = await supabase.auth.getUser();

                if (!active) return;

                if (authError || !user) {
                    setMotherName("مادر عزیز");
                    return;
                }

                const { data, error } = await supabase
                    .from("profiles")
                    .select("full_name")
                    .eq("id", user.id)
                    .maybeSingle();

                if (!active) return;

                if (error) {
                    console.error(
                        "Error loading mother name:",
                        error
                    );
                    return;
                }

                if (data?.full_name?.trim()) {
                    setMotherName(data.full_name.trim());
                }
            } catch (error) {
                console.error(
                    "Could not load mother profile:",
                    error
                );
            }
        };

        const loadHealthProfile = () => {
            try {
                const saved = localStorage.getItem(
                    STORAGE_KEY
                );

                if (!saved) {
                    setProfile(null);
                    setLoaded(true);
                    return;
                }

                const parsed = JSON.parse(saved);

                if (
                    Array.isArray(parsed.statuses) &&
                    parsed.details &&
                    typeof parsed.details === "object"
                ) {
                    setProfile(parsed);
                } else {
                    setProfile(null);
                }
            } catch (error) {
                console.error(
                    "Could not load health profile:",
                    error
                );
                setProfile(null);
            }

            setLoaded(true);
        };

        loadHealthProfile();
        loadMotherName();

        const updateDay = () => {
            setToday(new Date());
        };

        const timer = window.setInterval(
            updateDay,
            60000
        );

        window.addEventListener(
            "storage",
            loadHealthProfile
        );

        window.addEventListener(
            "madar-health-profile-updated",
            loadHealthProfile
        );

        return () => {
            active = false;
            window.clearInterval(timer);

            window.removeEventListener(
                "storage",
                loadHealthProfile
            );

            window.removeEventListener(
                "madar-health-profile-updated",
                loadHealthProfile
            );
        };
    }, []);

    /* ----------------------------------
       Pregnancy Calculation
    ---------------------------------- */

    const pregnancy = useMemo(() => {
        if (!profile?.statuses.includes("pregnant")) {
            return null;
        }

        return calculatePregnancy(
            profile.details.lastPeriod,
            today
        );
    }, [profile, today]);

    /* ----------------------------------
       Baby Age
    ---------------------------------- */

    const babyAge = useMemo(() => {
        if (!profile?.details.babyBirthDate) {
            return null;
        }

        const birth = parseDate(
            profile.details.babyBirthDate
        );

        if (!birth) return null;

        const days = dateDifference(birth, today);

        if (days < 0) return null;

        const months = Math.floor(days / 30.4375);

        return {
            days,
            months,
            remainingDays: Math.max(
                0,
                days - Math.floor(months * 30.4375)
            ),
        };
    }, [profile, today]);

    const pregnancyGuide = useMemo(() => {
        if (!pregnancy) return null;

        return getBabyDescription(pregnancy.weeks);
    }, [pregnancy]);

    /* ----------------------------------
       Loading
    ---------------------------------- */

    if (!loaded) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center gap-3 text-[#62527A]">
                <RefreshCw
                    className="animate-spin"
                    size={22}
                />
                <span>
                    در حال بارگذاری داشبورد...
                </span>
            </div>
        );
    }

    /* ----------------------------------
       Status
    ---------------------------------- */

    const isPregnant =
        profile?.statuses.includes("pregnant");

    const isBreastfeeding =
        profile?.statuses.includes("breastfeeding");

    const isPostpartum =
        profile?.statuses.includes("postpartum");

    const isPlanning =
        profile?.statuses.includes("planning");

    const statusLabels =
        profile?.statuses.map((status) => {
            const labels: Record<string, string> = {
                pregnant: "باردار",
                postpartum: "پس از ولادت",
                breastfeeding: "شیردهی",
                planning: "برنامه‌ریزی بارداری",
                other: "وضعیت دیگر",
            };

            return labels[status] || status;
        }) || [];

    /* ----------------------------------
       UI
    ---------------------------------- */

    return (
        <div
            dir="rtl"
            className="mx-auto w-full max-w-[1600px] min-w-0 space-y-6 pb-10 sm:space-y-8"
        >
            {/* Welcome Header */}

            <section className="relative overflow-hidden rounded-3xl bg-[#62527A] p-5 text-white sm:p-8 lg:p-9">
                <div className="absolute -left-12 -top-12 h-52 w-52 rounded-full bg-white/[0.05]" />
                <div className="absolute -bottom-24 right-[45%] h-64 w-64 rounded-full bg-white/[0.04]" />

                <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div className="max-w-2xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs text-white/85">
                            <HeartPulse size={16} />
                            فضای شخصی سلامت مادر و کودک
                        </div>

                        <h1 className="text-2xl font-bold leading-relaxed sm:text-3xl">
                            سلام {motherName}! 🌸
                        </h1>

                        <p className="mt-3 text-sm leading-8 text-white/80 sm:text-base">
                            اینجا همراه شما هستیم تا وضعیت سلامت، مراقبت‌های روزانه و رشد کودک خود را بهتر دنبال کنید.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                                href="/dashboard/pregnancy"
                                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#62527A] transition hover:bg-[#FBF9F6]"
                            >
                                {profile
                                    ? "مشاهده اطلاعات صحی"
                                    : "ثبت اطلاعات صحی"}
                                <ArrowLeft size={17} />
                            </Link>

                            <Link
                                href="/dashboard/settings"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                <Settings size={17} />
                                تنظیمات حساب
                            </Link>
                        </div>
                    </div>

                    <div className="hidden shrink-0 items-center justify-center lg:flex">
                        <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-white/10">
                            <HeartPulse
                                size={76}
                                strokeWidth={1.2}
                                className="text-white/90"
                            />
                        </div>
                    </div>
                </div>

                <Sparkles
                    size={50}
                    className="absolute bottom-7 left-[36%] text-white/10"
                />
            </section>

            {/* Date and status */}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm text-[#817989]">
                    <CalendarDays
                        size={17}
                        className="text-[#62527A]"
                    />
                    {formatDate(today)}
                </div>

                {profile && (
                    <div className="flex flex-wrap gap-2">
                        {statusLabels.map((label) => (
                            <span
                                key={label}
                                className="rounded-full bg-[#EAF1EB] px-3 py-1.5 text-xs font-semibold text-[#688B70]"
                            >
                                {label}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Empty Profile */}

            {!profile && (
                <section className="rounded-3xl border border-[#EEE9F1] bg-white p-6 text-center sm:p-10">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F2EEF6] text-[#62527A]">
                        <HeartPulse size={32} />
                    </div>

                    <h2 className="mt-5 text-xl font-bold text-[#302B36]">
                        حساب صحی خود را تکمیل کنید
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-8 text-[#817989]">
                        برای دریافت اطلاعات و مراقبت‌های متناسب با وضعیت خود، ابتدا اطلاعات صحی‌تان را ثبت کنید.
                    </p>

                    <Link
                        href="/dashboard/pregnancy"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#514263]"
                    >
                        تکمیل اطلاعات صحی
                        <ArrowLeft size={17} />
                    </Link>
                </section>
            )}

            {/* Pregnancy */}

            {isPregnant && (
                <>
                    {!pregnancy ? (
                        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                            <div className="flex items-start gap-3">
                                <AlertCircle
                                    className="mt-1 shrink-0 text-amber-700"
                                    size={22}
                                />

                                <div>
                                    <h2 className="font-bold text-amber-900">
                                        اطلاعات بارداری نیاز به بررسی دارد
                                    </h2>

                                    <p className="mt-2 text-sm leading-7 text-amber-800">
                                        تاریخ آخرین عادت ماهوار معتبر نیست یا خارج از محدوده محاسبه قرار دارد. لطفاً اطلاعات خود را بررسی کنید.
                                    </p>

                                    <Link
                                        href="/dashboard/pregnancy"
                                        className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-amber-900 hover:underline"
                                    >
                                        بررسی اطلاعات
                                        <ArrowLeft size={16} />
                                    </Link>
                                </div>
                            </div>
                        </section>
                    ) : (
                        <>
                            {/* Pregnancy Overview */}

                            <section className="overflow-hidden rounded-3xl border border-[#EEE9F1] bg-white">
                                <div className="bg-[#F2EEF6] p-5 sm:p-7">
                                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                                        <div>
                                            <div className="flex items-center gap-2 text-sm font-semibold text-[#62527A]">
                                                <Baby size={19} />
                                                مسیر رشد کودک شما
                                            </div>

                                            <h2 className="mt-3 text-2xl font-bold text-[#302B36] sm:text-3xl">
                                                هفته {formatNumber(pregnancy.weeks + 1)} بارداری
                                            </h2>

                                            <p className="mt-2 text-sm text-[#817989]">
                                                {formatNumber(pregnancy.weeks)} هفته و {formatNumber(pregnancy.remainingDays)} روز کامل سپری شده است.
                                            </p>
                                        </div>

                                        <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-[5px] border-[#AFA0C8] bg-white text-[#62527A]">
                                            <span className="text-3xl font-bold">
                                                {formatNumber(pregnancy.weeks + 1)}
                                            </span>
                                            <span className="text-xs">
                                                هفته
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-7">
                                        <div className="mb-2 flex justify-between text-xs text-[#817989]">
                                            <span>
                                                پیشرفت تقریبی بارداری
                                            </span>

                                            <span>
                                                {formatNumber(
                                                    Math.round(pregnancy.progress)
                                                )}٪
                                            </span>
                                        </div>

                                        <div className="h-3 overflow-hidden rounded-full bg-white">
                                            <div
                                                className="h-full rounded-full bg-[#9EB7A5] transition-all duration-500"
                                                style={{
                                                    width: `${pregnancy.progress}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 divide-y divide-[#EEE9F1] sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:divide-x-reverse">
                                    <div className="p-5 text-center">
                                        <CalendarDays
                                            className="mx-auto text-[#62527A]"
                                            size={23}
                                        />

                                        <p className="mt-2 text-xs text-[#817989]">
                                            مرحله بارداری
                                        </p>

                                        <p className="mt-1 font-bold text-[#302B36]">
                                            {getStage(pregnancy.weeks)}
                                        </p>
                                    </div>

                                    <div className="p-5 text-center">
                                        <Clock3
                                            className="mx-auto text-[#62527A]"
                                            size={23}
                                        />

                                        <p className="mt-2 text-xs text-[#817989]">
                                            روزهای باقی‌مانده تا تاریخ احتمالی ولادت
                                        </p>

                                        <p className="mt-1 font-bold text-[#302B36]">
                                            {pregnancy.daysRemaining >= 0
                                                ? `${formatNumber(pregnancy.daysRemaining)} روز`
                                                : "تاریخ احتمالی گذشته است"}
                                        </p>
                                    </div>

                                    <div className="p-5 text-center">
                                        <HeartPulse
                                            className="mx-auto text-[#62527A]"
                                            size={23}
                                        />

                                        <p className="mt-2 text-xs text-[#817989]">
                                            تاریخ احتمالی ولادت
                                        </p>

                                        <p className="mt-1 text-sm font-bold text-[#302B36]">
                                            {formatDate(pregnancy.dueDate)}
                                        </p>
                                    </div>
                                </div>

                                <div className="border-t border-[#EEE9F1] px-5 py-4">
                                    <Link
                                        href="/dashboard/pregnancy"
                                        className="inline-flex items-center gap-2 text-sm font-bold text-[#62527A] hover:underline"
                                    >
                                        مدیریت اطلاعات بارداری
                                        <ArrowLeft size={16} />
                                    </Link>
                                </div>
                            </section>

                            {/* Calendar */}

                            {profile.details.lastPeriod && (
                                <PregnancyCalendar
                                    today={today}
                                    lastPeriod={profile.details.lastPeriod}
                                    dueDate={pregnancy.dueDate}
                                    currentWeek={pregnancy.weeks + 1}
                                />
                            )}

                            {/* Baby Development */}

                            <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-7">
                                <SectionHeading
                                    title="رشد و تکامل کودک"
                                    description="آشنایی با مرحله فعلی رشد کودک شما"
                                    icon={Baby}
                                />

                                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-[#F2EEF6]">
                                        <Baby
                                            size={43}
                                            className="text-[#62527A]"
                                        />
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold text-[#302B36]">
                                            {pregnancyGuide?.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-8 text-[#817989]">
                                            {pregnancyGuide?.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-5 rounded-2xl bg-[#EAF1EB] p-4">
                                    <div className="flex items-start gap-3">
                                        <ShieldCheck
                                            className="mt-1 shrink-0 text-[#688B70]"
                                            size={21}
                                        />

                                        <p className="text-sm leading-7 text-[#52765E]">
                                            رشد هر کودک متفاوت است. برای ارزیابی دقیق رشد و سلامت جنین، معاینات منظم توسط کارمند صحی ضروری است.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Care Tasks */}

                            <section>
                                <SectionHeading
                                    title="مراقبت‌های مهم این دوره"
                                    description="چند یادآوری عمومی برای مراقبت بهتر از خود و کودک‌تان"
                                    icon={ClipboardCheck}
                                />

                                <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                    {getCareTasks(pregnancy.weeks).map(
                                        (task) => {
                                            const Icon = task.icon;

                                            return (
                                                <div
                                                    key={task.title}
                                                    className="rounded-2xl border border-[#EEE9F1] bg-white p-5 transition hover:shadow-sm"
                                                >
                                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF1EB] text-[#688B70]">
                                                        <Icon size={22} />
                                                    </div>

                                                    <h3 className="mt-4 font-bold text-[#302B36]">
                                                        {task.title}
                                                    </h3>

                                                    <p className="mt-2 text-sm leading-7 text-[#817989]">
                                                        {task.description}
                                                    </p>
                                                </div>
                                            );
                                        }
                                    )}
                                </div>
                            </section>
                        </>
                    )}
                </>
            )}

            {/* Breastfeeding */}

            {isBreastfeeding && (
                <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-7">
                    <SectionHeading
                        title="مراقبت از کودک شما"
                        description="اطلاعات ثبت‌شده درباره سن و وضعیت کودک"
                        icon={Baby}
                    />

                    {babyAge ? (
                        <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            <StatCard
                                icon={Baby}
                                title="سن کودک"
                                value={`${formatNumber(babyAge.months)} ماه و ${formatNumber(babyAge.remainingDays)} روز`}
                            />

                            <StatCard
                                icon={Activity}
                                title="وزن ثبت‌شده"
                                value={
                                    profile?.details.babyWeight
                                        ? `${profile.details.babyWeight} کیلوگرام`
                                        : "ثبت نشده"
                                }
                                color="green"
                            />

                            <StatCard
                                icon={Heart}
                                title="قد ثبت‌شده"
                                value={
                                    profile?.details.babyHeight
                                        ? `${profile.details.babyHeight} سانتی‌متر`
                                        : "ثبت نشده"
                                }
                                color="cream"
                            />
                        </div>
                    ) : (
                        <div className="rounded-2xl bg-[#FBF9F6] p-5">
                            <p className="text-sm leading-7 text-[#817989]">
                                برای نمایش سن کودک، تاریخ تولد او را در اطلاعات صحی ثبت کنید.
                            </p>

                            <Link
                                href="/dashboard/pregnancy"
                                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#62527A]"
                            >
                                ثبت اطلاعات کودک
                                <ArrowLeft size={16} />
                            </Link>
                        </div>
                    )}

                    <div className="mt-5 rounded-2xl bg-[#EAF1EB] p-4">
                        <p className="text-sm leading-7 text-[#52765E]">
                            برای پیگیری رشد کودک، اندازه‌گیری وزن و قد را در زمان‌های مناسب و طبق توصیه کارمند صحی انجام دهید.
                        </p>
                    </div>
                </section>
            )}

            {/* Postpartum */}

            {isPostpartum && (
                <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-7">
                    <SectionHeading
                        title="مراقبت از مادر پس از ولادت"
                        description="سلامت مادر پس از تولد کودک نیز به مراقبت نیاز دارد."
                        icon={HeartPulse}
                    />

                    <p className="text-sm leading-8 text-[#817989]">
                        در کنار مراقبت از کودک، سلامت جسمی و روحی خود را نیز جدی بگیرید. برای معاینات پس از ولادت، تغذیه مناسب، استراحت و هرگونه نگرانی صحی با کارمند صحی مشوره کنید.
                    </p>

                    {profile?.details.birthDate &&
                        parseDate(profile.details.birthDate) && (
                            <div className="mt-5 rounded-2xl bg-[#F2EEF6] p-4">
                                <p className="text-xs text-[#817989]">
                                    تاریخ ثبت‌شده ولادت
                                </p>

                                <p className="mt-2 font-bold text-[#62527A]">
                                    {formatDate(
                                        parseDate(profile.details.birthDate)!
                                    )}
                                </p>
                            </div>
                        )}
                </section>
            )}

            {/* Planning Pregnancy */}

            {isPlanning && (
                <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-7">
                    <SectionHeading
                        title="آمادگی برای یک بارداری سالم"
                        description="مراقبت از سلامت پیش از بارداری اهمیت دارد."
                        icon={Heart}
                    />

                    <p className="text-sm leading-8 text-[#817989]">
                        پیش از بارداری، بررسی عمومی سلامت، تغذیه متوازن، بررسی واکسین‌ها و مشوره درباره مصرف فولیک‌اسید را با کارمند صحی در برنامه خود قرار دهید.
                    </p>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {[
                            "بررسی عمومی سلامت",
                            "تغذیه متوازن",
                            "مشوره درباره فولیک‌اسید",
                            "بررسی واکسین‌ها",
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-3 rounded-xl bg-[#FBF9F6] p-4 text-sm text-[#625B69]"
                            >
                                <CircleCheck
                                    size={18}
                                    className="shrink-0 text-[#688B70]"
                                />
                                {item}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Quick Stats */}

            {profile && (
                <section>
                    <SectionHeading
                        title="خلاصه اطلاعات شما"
                        description="نگاهی سریع به اطلاعات حساب صحی شما"
                        icon={Activity}
                    />

                    <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        <StatCard
                            icon={CalendarDays}
                            title="تاریخ امروز"
                            value={formatDate(today)}
                            color="green"
                        />

                        <StatCard
                            icon={ShieldCheck}
                            title="پلتفرم مراقبت"
                            value="MADAR"
                            color="cream"
                        />

                        <StatCard
                            icon={HeartPulse}
                            title="وضعیت ثبت‌شده"
                            value={statusLabels.join("، ") || "ثبت نشده"}
                        />
                    </div>
                </section>
            )}

            {/* Quick Access */}

            <section>
                <SectionHeading
                    title="دسترسی سریع"
                    description="بخش‌های مهم حساب خود را به‌آسانی مدیریت کنید."
                    icon={Sparkles}
                />

                <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <QuickCard
                        icon={HeartPulse}
                        title="اطلاعات صحی"
                        description="مدیریت اطلاعات شخصی و وضعیت بارداری"
                        href="/dashboard/pregnancy"
                        color="bg-[#F2EEF6]"
                    />

                    <QuickCard
                        icon={Bell}
                        title="یادآوری‌های من"
                        description="مدیریت برنامه مراقبت‌ها و معاینات"
                        href="/dashboard/reminders"
                        color="bg-[#EAF1EB]"
                    />

                    <QuickCard
                        icon={Stethoscope}
                        title="داکتران"
                        description="دسترسی به اطلاعات داکتران و خدمات صحی"
                        href="/dashboard/doctors"
                        color="bg-[#F4F0E9]"
                    />

                    <QuickCard
                        icon={Settings}
                        title="تنظیمات حساب"
                        description="مدیریت حساب و اطلاعات شخصی"
                        href="/dashboard/settings"
                        color="bg-[#F2EEF6]"
                    />
                </div>
            </section>

            {/* Daily Advice */}

            <section className="rounded-3xl border border-[#EEE9F1] bg-[#F2EEF6] p-5 sm:p-7">
                <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#62527A]">
                        <Sun size={24} />
                    </div>

                    <div>
                        <h2 className="font-bold text-[#302B36]">
                            یادآوری امروز 🌷
                        </h2>

                        <p className="mt-2 text-sm leading-8 text-[#756D7D]">
                            برای سلامت خود وقت اختصاص دهید. تغذیه مناسب، نوشیدن آب کافی، استراحت و مراجعه منظم به مرکز صحی از بخش‌های مهم مراقبت هستند.
                        </p>
                    </div>
                </div>
            </section>

            {/* Educational Articles */}

            <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-7">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF1EB] text-[#688B70]">
                            <BookOpen size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-[#302B36]">
                                دانش بیشتر، مراقبت بهتر
                            </h2>

                            <p className="mt-1 text-sm text-[#817989]">
                                مطالب آموزشی سلامت مادر و کودک
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/articles"
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#62527A] hover:underline"
                    >
                        مشاهده همه مقالات
                        <ArrowLeft size={17} />
                    </Link>
                </div>
            </section>

            {/* Medical Safety Notice */}

            <section className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
                <div className="flex items-start gap-3">
                    <ShieldCheck
                        className="mt-1 shrink-0 text-[#62527A]"
                        size={22}
                    />

                    <div>
                        <h3 className="font-bold text-[#302B36]">
                            نکته مهم درباره سلامت شما
                        </h3>

                        <p className="mt-2 text-sm leading-8 text-[#817989]">
                            اطلاعات و محاسبات این داشبورد برای آگاهی و آموزش هستند و جایگزین تشخیص یا مشوره داکتر نمی‌شوند. در صورت خون‌ریزی، درد شدید شکم، سردرد شدید، تاری دید، دشواری تنفس یا کاهش محسوس حرکات جنین، فوراً به مرکز صحی مراجعه کنید.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
