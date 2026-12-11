
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Plus,
    Stethoscope,
    Clock3,
    Trash2,
    X,
    Baby,
    CalendarCheck,
    FlaskConical,
    Bell,
} from "lucide-react";

import {
    jalaaliMonthLength,
    toGregorian,
    toJalaali,
} from "jalaali-js";

type CalendarEvent = {
    id: string;
    title: string;
    date: string;
    time: string;
    type: "doctor" | "test" | "reminder" | "other";
    note: string;
};

type Props = {
    today: Date;
    lastPeriod: string;
    dueDate: Date | null;
    currentWeek: number | null;
};

const STORAGE_KEY = "madar-calendar-events";

const weekdays = [
    "شنبه",
    "یکشنبه",
    "دوشنبه",
    "سه‌شنبه",
    "چهارشنبه",
    "پنجشنبه",
    "جمعه",
];

const eventTypes = {
    doctor: {
        label: "نوبت داکتر",
        color: "#688B70",
        background: "#EAF1EB",
        icon: Stethoscope,
    },
    test: {
        label: "آزمایش صحی",
        color: "#8B75A9",
        background: "#F2EEF6",
        icon: FlaskConical,
    },
    reminder: {
        label: "یادآوری",
        color: "#A68B50",
        background: "#F7F1E5",
        icon: Bell,
    },
    other: {
        label: "تاریخ مهم",
        color: "#62527A",
        background: "#F2EEF6",
        icon: CalendarCheck,
    },
};

function dateKey(date: Date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");

    return `${y}-${m}-${d}`;
}

function parseDate(value?: string) {
    if (!value) return new Date(NaN);

    const parts = value.split("-").map(Number);

    if (
        parts.length !== 3 ||
        parts.some(Number.isNaN)
    ) {
        return new Date(NaN);
    }

    const [year, month, day] = parts;

    // پشتیبانی از تاریخ شمسی با فرمت YYYY-MM-DD
    if (year >= 1300 && year <= 1500) {
        try {
            const result = toGregorian(year, month, day);

            const date = new Date(
                result.gy,
                result.gm - 1,
                result.gd
            );

            if (
                date.getFullYear() !== result.gy ||
                date.getMonth() !== result.gm - 1 ||
                date.getDate() !== result.gd
            ) {
                return new Date(NaN);
            }

            return date;
        } catch {
            return new Date(NaN);
        }
    }

    // تاریخ میلادی
    const date = new Date(year, month - 1, day);

    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return new Date(NaN);
    }

    return date;
}

function addDays(date: Date, amount: number) {
    const result = new Date(date);
    result.setDate(result.getDate() + amount);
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

    return Math.round((b - a) / 86400000);
}

function jalaliDate(jy: number, jm: number, jd: number) {
    const result = toGregorian(jy, jm, jd);

    return new Date(
        result.gy,
        result.gm - 1,
        result.gd
    );
}

function formatDate(date: Date) {
    if (Number.isNaN(date.getTime())) return "تاریخ نامعتبر";

    return date.toLocaleDateString("fa-AF-u-ca-persian", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}

function persianNumber(number: number) {
    return new Intl.NumberFormat("fa-AF").format(number);
}

function startOfWeek(date: Date) {
    const result = new Date(date);
    result.setDate(result.getDate() - ((result.getDay() + 1) % 7));
    return result;
}

export default function PregnancyCalendar({
    today,
    lastPeriod,
    dueDate,
    currentWeek,
}: Props) {
    const [view, setView] = useState<"month" | "week">("month");

    const [selectedDate, setSelectedDate] = useState(
        () => dateKey(today)
    );

    const [month, setMonth] = useState(() => {
        const j = toJalaali(today);

        return {
            jy: j.jy,
            jm: j.jm,
        };
    });

    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [loaded, setLoaded] = useState(false);

    const [showForm, setShowForm] = useState(false);

    const [title, setTitle] = useState("");
    const [time, setTime] = useState("09:00");
    const [type, setType] =
        useState<CalendarEvent["type"]>("doctor");
    const [note, setNote] = useState("");

    const selected = useMemo(
        () => parseDate(selectedDate),
        [selectedDate]
    );

    const lmp = useMemo(
        () => parseDate(lastPeriod),
        [lastPeriod]
    );

    const validLmp = !Number.isNaN(lmp.getTime());

    // بارگذاری برنامه‌های ذخیره‌شده
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved) {
                const parsed = JSON.parse(saved);

                if (Array.isArray(parsed)) {
                    const validEvents = parsed.filter(
                        (event): event is CalendarEvent =>
                            event &&
                            typeof event.id === "string" &&
                            typeof event.title === "string" &&
                            typeof event.date === "string" &&
                            typeof event.time === "string" &&
                            ["doctor", "test", "reminder", "other"].includes(
                                event.type
                            )
                    );

                    setEvents(validEvents);
                }
            }
        } catch (error) {
            console.error("Calendar loading error:", error);
        } finally {
            setLoaded(true);
        }
    }, []);

    // ذخیره برنامه‌ها
    useEffect(() => {
        if (!loaded) return;

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(events)
            );
        } catch (error) {
            console.error("Calendar saving error:", error);
        }
    }, [events, loaded]);

    // ساخت روزهای قابل نمایش
    const visibleDays = useMemo(() => {
        if (view === "week") {
            const start = startOfWeek(selected);

            return Array.from(
                { length: 7 },
                (_, index) => addDays(start, index)
            );
        }

        const first = jalaliDate(month.jy, month.jm, 1);
        const offset = (first.getDay() + 1) % 7;
        const total = jalaaliMonthLength(month.jy, month.jm);

        const cells = Math.ceil((offset + total) / 7) * 7;

        return Array.from(
            { length: cells },
            (_, index) => {
                const day = index - offset + 1;

                if (day < 1 || day > total) return null;

                return jalaliDate(month.jy, month.jm, day);
            }
        );
    }, [view, selected, month]);

    // برنامه‌های تاریخ انتخاب‌شده
    const selectedEvents = useMemo(
        () =>
            events
                .filter((event) => event.date === selectedDate)
                .sort((a, b) => a.time.localeCompare(b.time)),
        [events, selectedDate]
    );

    // تغییر ماه
    function changeMonth(amount: number) {
        const total = month.jy * 12 + month.jm - 1 + amount;

        const jy = Math.floor(total / 12);
        const jm = ((total % 12) + 12) % 12 + 1;

        setMonth({ jy, jm });

        setSelectedDate(
            dateKey(jalaliDate(jy, jm, 1))
        );
    }

    // تغییر هفته
    function changeWeek(amount: number) {
        const next = addDays(selected, amount * 7);
        const j = toJalaali(next);

        setSelectedDate(dateKey(next));
        setMonth({ jy: j.jy, jm: j.jm });
    }

    // انتخاب یک روز
    function selectDay(date: Date) {
        setSelectedDate(dateKey(date));

        const j = toJalaali(date);

        setMonth({
            jy: j.jy,
            jm: j.jm,
        });
    }

    // ثبت برنامه جدید
    function addEvent(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!title.trim()) return;

        const newEvent: CalendarEvent = {
            id: `${Date.now()}-${Math.random()}`,
            title: title.trim(),
            date: selectedDate,
            time,
            type,
            note: note.trim(),
        };

        setEvents((previous) => [...previous, newEvent]);

        setTitle("");
        setTime("09:00");
        setType("doctor");
        setNote("");
        setShowForm(false);
    }

    // حذف برنامه
    function deleteEvent(id: string) {
        setEvents((previous) =>
            previous.filter((event) => event.id !== id)
        );
    }

    const monthLabel = jalaliDate(month.jy, month.jm, 1)
        .toLocaleDateString("fa-AF-u-ca-persian", {
            year: "numeric",
            month: "long",
        });

    return (
        <section
            dir="rtl"
            className="rounded-3xl border border-[#EEE9F1] bg-white p-4 shadow-sm sm:p-6 lg:p-7"
        >
            {/* Header */}

            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2EEF6] text-[#62527A]">
                            <CalendarDays size={23} />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-[#302B36]">
                                تقویم بارداری من
                            </h2>

                            <p className="mt-1 text-xs text-[#817989]">
                                تمام روزها و برنامه‌های مهم خود را مدیریت کنید.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl bg-[#FBF9F6] p-1">
                    <button
                        type="button"
                        onClick={() => setView("month")}
                        className={`rounded-lg px-4 py-2 text-sm font-semibold ${view === "month"
                                ? "bg-[#62527A] text-white"
                                : "text-[#817989]"
                            }`}
                    >
                        ماهانه
                    </button>

                    <button
                        type="button"
                        onClick={() => setView("week")}
                        className={`rounded-lg px-4 py-2 text-sm font-semibold ${view === "week"
                                ? "bg-[#62527A] text-white"
                                : "text-[#817989]"
                            }`}
                    >
                        هفتگی
                    </button>
                </div>
            </div>

            {/* Pregnancy summary */}

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#F2EEF6] p-4">
                    <Baby className="mb-2 text-[#62527A]" size={21} />

                    <p className="text-xs text-[#817989]">
                        هفته فعلی بارداری
                    </p>

                    <p className="mt-1 text-xl font-bold text-[#62527A]">
                        {currentWeek
                            ? `هفته ${persianNumber(currentWeek)}`
                            : "تاریخ ثبت نشده"}
                    </p>
                </div>

                <div className="rounded-2xl bg-[#EAF1EB] p-4">
                    <CalendarCheck
                        className="mb-2 text-[#688B70]"
                        size={21}
                    />

                    <p className="text-xs text-[#688B70]">
                        تاریخ احتمالی ولادت
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#52765E]">
                        {dueDate ? formatDate(dueDate) : "ثبت نشده"}
                    </p>
                </div>

                <div className="rounded-2xl bg-[#FBF9F6] p-4">
                    <CalendarDays
                        className="mb-2 text-[#62527A]"
                        size={21}
                    />

                    <p className="text-xs text-[#817989]">
                        تاریخ انتخاب‌شده
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#302B36]">
                        {formatDate(selected)}
                    </p>
                </div>
            </div>

            {/* Calendar navigation */}

            <div className="mt-7 flex items-center justify-between gap-2">
                <button
                    type="button"
                    onClick={() =>
                        view === "month"
                            ? changeMonth(-1)
                            : changeWeek(-1)
                    }
                    className="rounded-xl border border-[#EEE9F1] p-2 text-[#62527A] hover:bg-[#F2EEF6]"
                    aria-label="قبلی"
                >
                    <ChevronRight size={20} />
                </button>

                <h3 className="text-base font-bold text-[#302B36] sm:text-lg">
                    {view === "month"
                        ? monthLabel
                        : `${formatDate(startOfWeek(selected))} تا ${formatDate(
                            addDays(startOfWeek(selected), 6)
                        )}`}
                </h3>

                <button
                    type="button"
                    onClick={() =>
                        view === "month"
                            ? changeMonth(1)
                            : changeWeek(1)
                    }
                    className="rounded-xl border border-[#EEE9F1] p-2 text-[#62527A] hover:bg-[#F2EEF6]"
                    aria-label="بعدی"
                >
                    <ChevronLeft size={20} />
                </button>
            </div>

            {/* Weekdays and days */}

            <div className="mt-5 grid grid-cols-7 gap-1 sm:gap-2">
                {weekdays.map((day) => (
                    <div
                        key={day}
                        className="py-2 text-center text-[10px] font-bold text-[#9A91A0] sm:text-xs"
                    >
                        {day}
                    </div>
                ))}

                {visibleDays.map((date, index) => {
                    if (!date) {
                        return (
                            <div
                                key={`empty-${index}`}
                                className="min-h-[65px] sm:min-h-[90px]"
                            />
                        );
                    }

                    const key = dateKey(date);
                    const j = toJalaali(date);

                    const isToday = key === dateKey(today);
                    const isSelected = key === selectedDate;

                    const pregnancyDays = validLmp
                        ? differenceInDays(lmp, date)
                        : -1;

                    const gestationWeek =
                        pregnancyDays >= 0 && pregnancyDays <= 315
                            ? Math.floor(pregnancyDays / 7) + 1
                            : null;

                    const isCurrentWeek =
                        currentWeek !== null &&
                        gestationWeek === currentWeek;

                    const isDue =
                        dueDate !== null &&
                        key === dateKey(dueDate);

                    const dayEvents = events.filter(
                        (event) => event.date === key
                    );

                    let style =
                        "border-[#EEE9F1] bg-white text-[#302B36]";

                    if (isCurrentWeek) {
                        style =
                            "border-[#AFA0C8] bg-[#F2EEF6] text-[#62527A]";
                    }

                    if (isDue) {
                        style =
                            "border-[#9EB7A5] bg-[#EAF1EB] text-[#52765E]";
                    }

                    if (isToday) {
                        style =
                            "border-[#62527A] bg-[#62527A] text-white";
                    }

                    return (
                        <button
                            key={key}
                            type="button"
                            onClick={() => selectDay(date)}
                            title={`${formatDate(date)}${gestationWeek
                                    ? ` - هفته ${gestationWeek} بارداری`
                                    : ""
                                }`}
                            className={`relative flex min-h-[65px] min-w-0 flex-col items-center justify-start rounded-xl border p-1.5 transition hover:border-[#62527A] sm:min-h-[90px] sm:p-2 ${isSelected && !isToday
                                    ? "ring-2 ring-[#62527A] ring-offset-1"
                                    : ""
                                } ${style}`}
                        >
                            <span className="text-sm font-bold sm:text-base">
                                {persianNumber(j.jd)}
                            </span>

                            {isToday && (
                                <span className="mt-1 text-[9px] text-white/90">
                                    امروز
                                </span>
                            )}

                            {isCurrentWeek && !isToday && (
                                <span className="mt-1 hidden text-[9px] sm:block">
                                    هفته {persianNumber(gestationWeek!)}
                                </span>
                            )}

                            {isDue && (
                                <span className="mt-1 text-[9px] font-bold">
                                    ولادت
                                </span>
                            )}

                            {dayEvents.length > 0 && (
                                <div className="mt-auto flex items-center gap-1 pt-1">
                                    {dayEvents.slice(0, 3).map((event) => (
                                        <span
                                            key={event.id}
                                            className="h-1.5 w-1.5 rounded-full"
                                            style={{
                                                backgroundColor: isToday
                                                    ? "#FFFFFF"
                                                    : eventTypes[event.type].color,
                                            }}
                                        />
                                    ))}
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Legend */}

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3 border-t border-[#EEE9F1] pt-4 text-[11px] text-[#817989]">
                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded bg-[#62527A]" />
                    امروز
                </span>

                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded border border-[#AFA0C8] bg-[#F2EEF6]" />
                    هفته فعلی بارداری
                </span>

                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded border border-[#9EB7A5] bg-[#EAF1EB]" />
                    تاریخ احتمالی ولادت
                </span>

                <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#688B70]" />
                    برنامه ثبت‌شده
                </span>
            </div>

            {/* Selected date events */}

            <div className="mt-7 rounded-2xl bg-[#FBF9F6] p-4 sm:p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h3 className="font-bold text-[#302B36]">
                            برنامه‌های من
                        </h3>

                        <p className="mt-1 text-xs text-[#817989]">
                            {formatDate(selected)}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowForm(!showForm)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#62527A] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#514263]"
                    >
                        {showForm ? <X size={17} /> : <Plus size={17} />}

                        {showForm ? "بستن" : "ثبت تاریخ مهم"}
                    </button>
                </div>

                {/* Add event form */}

                {showForm && (
                    <form
                        onSubmit={addEvent}
                        className="mt-5 space-y-4 rounded-2xl border border-[#EEE9F1] bg-white p-4"
                    >
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                عنوان برنامه
                            </label>

                            <input
                                required
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="مثلاً معاینه ماهانه داکتر"
                                className="w-full rounded-xl border border-[#EEE9F1] bg-white px-4 py-3 text-sm outline-none focus:border-[#62527A]"
                            />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                    نوع برنامه
                                </label>

                                <select
                                    value={type}
                                    onChange={(e) =>
                                        setType(
                                            e.target.value as CalendarEvent["type"]
                                        )
                                    }
                                    className="w-full rounded-xl border border-[#EEE9F1] bg-white px-4 py-3 text-sm outline-none focus:border-[#62527A]"
                                >
                                    <option value="doctor">
                                        نوبت داکتر
                                    </option>
                                    <option value="test">
                                        آزمایش صحی
                                    </option>
                                    <option value="reminder">
                                        یادآوری
                                    </option>
                                    <option value="other">
                                        تاریخ مهم
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                    ساعت
                                </label>

                                <input
                                    type="time"
                                    value={time}
                                    onChange={(e) => setTime(e.target.value)}
                                    className="w-full rounded-xl border border-[#EEE9F1] bg-white px-4 py-3 text-sm outline-none focus:border-[#62527A]"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                توضیحات
                            </label>

                            <textarea
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                rows={3}
                                placeholder="آدرس داکتر یا معلومات بیشتر..."
                                className="w-full resize-none rounded-xl border border-[#EEE9F1] px-4 py-3 text-sm outline-none focus:border-[#62527A]"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-xl bg-[#62527A] px-5 py-3 text-sm font-bold text-white hover:bg-[#514263]"
                        >
                            ذخیره برنامه
                        </button>
                    </form>
                )}

                {/* Events list */}

                <div className="mt-4 space-y-3">
                    {selectedEvents.length === 0 ? (
                        <div className="py-7 text-center">
                            <CalendarDays
                                className="mx-auto text-[#AFA0C8]"
                                size={30}
                            />

                            <p className="mt-3 text-sm text-[#817989]">
                                برای این روز برنامه‌ای ثبت نشده است.
                            </p>
                        </div>
                    ) : (
                        selectedEvents.map((event) => {
                            const config = eventTypes[event.type];
                            const Icon = config.icon;

                            return (
                                <div
                                    key={event.id}
                                    className="flex items-start gap-3 rounded-xl border border-[#EEE9F1] bg-white p-4"
                                >
                                    <div
                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                                        style={{
                                            backgroundColor: config.background,
                                        }}
                                    >
                                        <Icon
                                            size={20}
                                            style={{ color: config.color }}
                                        />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h4 className="text-sm font-bold text-[#302B36]">
                                                {event.title}
                                            </h4>

                                            <span
                                                className="rounded-full px-2 py-1 text-[10px]"
                                                style={{
                                                    color: config.color,
                                                    backgroundColor:
                                                        config.background,
                                                }}
                                            >
                                                {config.label}
                                            </span>
                                        </div>

                                        <p className="mt-2 flex items-center gap-1 text-xs text-[#817989]">
                                            <Clock3 size={14} />
                                            {event.time}
                                        </p>

                                        {event.note && (
                                            <p className="mt-2 text-xs leading-6 text-[#817989]">
                                                {event.note}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => deleteEvent(event.id)}
                                        title="حذف برنامه"
                                        className="rounded-lg p-2 text-[#A58C8C] hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            <p className="mt-5 text-xs leading-7 text-[#9A91A0]">
                محاسبه هفته بارداری و تاریخ احتمالی ولادت تخمینی است.
                تاریخ‌های ثبت‌شده فعلاً در همین مرورگر ذخیره می‌شوند.
                برای همگام‌سازی در دستگاه‌های مختلف، اتصال به پایگاه
                داده حساب مادر لازم است.
            </p>
        </section>
    );
}
