
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
    Bell,
    BellRing,
    CalendarDays,
    Check,
    CheckCircle2,
    Clock,
    Heart,
    HeartPulse,
    Info,
    Milk,
    Plus,
    ShieldAlert,
    Stethoscope,
    Syringe,
    Trash2,
    Baby,
    Utensils,
    Pill,
    X,
    Sparkles,
    CalendarCheck,
    CircleAlert,
    BellOff,
} from "lucide-react";

type StatusId =
    | "pregnant"
    | "postpartum"
    | "breastfeeding"
    | "planning"
    | "other";

type HealthProfile = {
    statuses: StatusId[];
    savedAt: string;
    unlockAt: string;
    details: {
        lastPeriod?: string;
        cycleLength?: string;
        birthDate?: string;
        deliveryType?: string;
        babyBirthDate?: string;
        babySex?: string;
        babyWeight?: string;
        babyHeight?: string;
        birthWeight?: string;
        feedingType?: string;
        planningDate?: string;
        otherDetails?: string;
    };
};

type Reminder = {
    id: string;
    title: string;
    description: string;
    category: string;
    icon: string;
    date?: string;
};

type CustomReminder = {
    id: string;
    title: string;
    date: string;
    time: string;
};

const PROFILE_KEY = "madar-health-profile";
const DONE_KEY = "madar-reminders-done";
const CUSTOM_KEY = "madar-custom-reminders";
const TIME_KEY = "madar-reminder-time";
const NOTIFICATION_KEY = "madar-notification-enabled";
const SENT_KEY = "madar-reminder-notifications-sent";
const DAILY_SENT_KEY = "madar-notification-last-date";

const todayKey = () => {
    const now = new Date();

    return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
    ].join("-");
};

const formatDate = (value: string) => {
    const date = new Date(`${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) return "نامشخص";

    return date.toLocaleDateString("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
};

const addDays = (date: Date, days: number) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
};

const addMonths = (date: Date, months: number) => {
    const result = new Date(date);
    result.setMonth(result.getMonth() + months);
    return result;
};

const dateToKey = (date: Date) => {
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
    ].join("-");
};

const daysBetween = (first: Date, second: Date) =>
    Math.floor(
        (second.getTime() - first.getTime()) /
        (1000 * 60 * 60 * 24)
    );

function getPregnancyWeek(lastPeriod?: string) {
    if (!lastPeriod) return null;

    const start = new Date(`${lastPeriod}T00:00:00`);
    const days = daysBetween(start, new Date());

    if (Number.isNaN(start.getTime()) || days < 0 || days > 315) {
        return null;
    }

    return Math.floor(days / 7);
}

function getInfantAgeDays(birthDate?: string) {
    if (!birthDate) return null;

    const birth = new Date(`${birthDate}T00:00:00`);

    if (Number.isNaN(birth.getTime())) return null;

    return daysBetween(birth, new Date());
}

function getVaccineSchedule(birthDate?: string) {
    if (!birthDate) return [];

    const birth = new Date(`${birthDate}T00:00:00`);

    if (Number.isNaN(birth.getTime())) return [];

    return [
        {
            id: "birth",
            title: "واکسین‌های هنگام تولد",
            description: "کارت واکسین طفل را برای بررسی واکسین‌های زمان تولد به مرکز صحی ببرید.",
            date: birth,
        },
        {
            id: "6weeks",
            title: "واکسین‌های ۶ هفتگی",
            description: "نوبت واکسین طفل را در مرکز صحی بررسی کنید.",
            date: addDays(birth, 42),
        },
        {
            id: "10weeks",
            title: "واکسین‌های ۱۰ هفتگی",
            description: "نوبت بعدی واکسین طفل را بررسی کنید.",
            date: addDays(birth, 70),
        },
        {
            id: "14weeks",
            title: "واکسین‌های ۱۴ هفتگی",
            description: "کارت واکسین طفل را برای نوبت چهارده هفتگی بررسی کنید.",
            date: addDays(birth, 98),
        },
        {
            id: "9months",
            title: "واکسین‌های ۹ ماهگی",
            description: "واکسین‌های مورد نیاز این مرحله را از مرکز صحی بپرسید.",
            date: addMonths(birth, 9),
        },
        {
            id: "18months",
            title: "واکسین‌های ۱۸ ماهگی",
            description: "نوبت واکسین‌های ۱۸ ماهگی طفل را بررسی کنید.",
            date: addMonths(birth, 18),
        },
    ];
}

const pregnancyReminders: Reminder[] = [
    {
        id: "pregnancy-iron-folic",
        title: "مکمل آهن و فولیک‌اسید",
        description: "اگر این مکمل‌ها برای شما تجویز شده‌اند، مطابق دستور داکتر یا کارمند صحی مصرف کنید.",
        category: "مکمل‌ها",
        icon: "pill",
    },
    {
        id: "pregnancy-calcium",
        title: "پیگیری مصرف کلسیم",
        description: "اگر مصرف کلسیم برای شما توصیه شده است، طبق دستور کارمند صحی آن را مصرف کنید.",
        category: "مکمل‌ها",
        icon: "pill",
    },
    {
        id: "pregnancy-visit",
        title: "معاینات دوران بارداری",
        description: "برای بررسی فشار خون، رشد جنین و آزمایش‌های لازم، نوبت معاینه خود را پیگیری کنید.",
        category: "معاینات",
        icon: "doctor",
    },
    {
        id: "pregnancy-vaccine",
        title: "بررسی واکسین کزاز مادر",
        description: "کارت واکسین قبلی خود را به مرکز صحی ببرید تا نیاز به واکسین Td بررسی شود.",
        category: "واکسین",
        icon: "vaccine",
    },
    {
        id: "pregnancy-food",
        title: "تغذیه سالم و نوشیدن آب",
        description: "غذای متنوع و سالم مصرف کنید و در طول روز آب کافی بنوشید.",
        category: "مراقبت روزانه",
        icon: "food",
    },
    {
        id: "pregnancy-danger",
        title: "آگاهی از علایم خطر",
        description: "خون‌ریزی، سردرد شدید، تاری دید، تشنج، درد شدید شکم یا کاهش محسوس حرکات جنین نیازمند بررسی فوری است.",
        category: "علایم خطر",
        icon: "warning",
    },
];

const breastfeedingReminders: Reminder[] = [
    {
        id: "breastfeeding-demand",
        title: "شیردهی مطابق نیاز طفل",
        description: "طفل را مطابق نشانه‌های گرسنگی و نیازش، در روز و شب شیر بدهید.",
        category: "شیردهی",
        icon: "milk",
    },
    {
        id: "breastfeeding-position",
        title: "وضعیت درست شیردهی",
        description: "هنگام شیر دادن، طفل را نزدیک خود نگه دارید و از گرفتن درست سینه مطمئن شوید.",
        category: "شیردهی",
        icon: "milk",
    },
    {
        id: "breastfeeding-food",
        title: "تغذیه مناسب مادر",
        description: "غذای متنوع، آب کافی و استراحت مناسب را در برنامه روزانه خود قرار دهید.",
        category: "مراقبت مادر",
        icon: "food",
    },
    {
        id: "breastfeeding-growth",
        title: "پیگیری رشد طفل",
        description: "وزن و قد طفل را در معاینات منظم ثبت کنید و با کارمند صحی بررسی نمایید.",
        category: "رشد طفل",
        icon: "baby",
    },
    {
        id: "breastfeeding-vaccine",
        title: "بررسی کارت واکسین طفل",
        description: "کارت واکسین طفل را بررسی کنید و نوبت‌های بعدی را از مرکز صحی بپرسید.",
        category: "واکسین",
        icon: "vaccine",
    },
    {
        id: "breastfeeding-six-months",
        title: "توجه به تغذیه تکمیلی",
        description: "در شش ماه اول، شیر مادر غذای اصلی طفل است. از شش ماهگی غذای کمکی مناسب را آغاز کنید و شیردهی را ادامه دهید.",
        category: "تغذیه طفل",
        icon: "food",
    },
];

const postpartumReminders: Reminder[] = [
    {
        id: "postpartum-checkup",
        title: "معاینه پس از ولادت",
        description: "برای بررسی خون‌ریزی، فشار خون، درد، بهبود زخم و وضعیت عمومی خود به مرکز صحی مراجعه کنید.",
        category: "معاینات",
        icon: "doctor",
    },
    {
        id: "postpartum-rest",
        title: "استراحت و تغذیه مادر",
        description: "تا حد امکان استراحت کنید، غذای متنوع بخورید و از خانواده کمک بگیرید.",
        category: "مراقبت مادر",
        icon: "food",
    },
    {
        id: "postpartum-danger",
        title: "توجه به علایم خطر پس از ولادت",
        description: "خون‌ریزی شدید، تب، سردرد شدید، تاری دید، دشواری تنفس یا افکار آسیب‌رساندن به خود نیازمند کمک فوری است.",
        category: "علایم خطر",
        icon: "warning",
    },
];

const planningReminders: Reminder[] = [
    {
        id: "planning-checkup",
        title: "معاینه پیش از بارداری",
        description: "برای بررسی وضعیت عمومی صحت و آمادگی برای بارداری با کارمند صحی مشوره کنید.",
        category: "معاینات",
        icon: "doctor",
    },
    {
        id: "planning-folic",
        title: "مشوره درباره فولیک‌اسید",
        description: "درباره شروع فولیک‌اسید پیش از بارداری و مقدار مناسب آن با کارمند صحی مشوره کنید.",
        category: "مکمل‌ها",
        icon: "pill",
    },
    {
        id: "planning-medicine",
        title: "بررسی دواها و واکسین‌ها",
        description: "درباره دواهای مصرفی و وضعیت واکسین‌های خود پیش از بارداری مشوره بگیرید.",
        category: "مراقبت صحی",
        icon: "vaccine",
    },
    {
        id: "planning-food",
        title: "تغذیه و سبک زندگی سالم",
        description: "تغذیه متوازن، خواب کافی و فعالیت بدنی مناسب را در برنامه خود قرار دهید.",
        category: "مراقبت روزانه",
        icon: "food",
    },
];

function ReminderIcon({ type }: { type: string }) {
    const common = { size: 20, strokeWidth: 1.8 };

    switch (type) {
        case "pill":
            return <Pill {...common} />;
        case "doctor":
            return <Stethoscope {...common} />;
        case "vaccine":
            return <Syringe {...common} />;
        case "food":
            return <Utensils {...common} />;
        case "milk":
            return <Milk {...common} />;
        case "baby":
            return <Baby {...common} />;
        case "warning":
            return <ShieldAlert {...common} />;
        default:
            return <Heart {...common} />;
    }
}

function ReminderCard({
    item,
    done,
    onToggle,
}: {
    item: Reminder;
    done: boolean;
    onToggle: () => void;
}) {
    return (
        <article
            className={`group rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${done
                    ? "border-[#DCE9DF] bg-[#F8FBF8]"
                    : "border-[#EEE9F1] bg-white hover:border-[#CFC3DB]"
                }`}
        >
            <div className="flex items-start gap-4">
                <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${done
                            ? "bg-[#E6F0E8] text-[#6F9278]"
                            : "bg-[#F2EEF6] text-[#62527A]"
                        }`}
                >
                    <ReminderIcon type={item.icon} />
                </div>

                <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#F5F1F7] px-2.5 py-1 text-[11px] font-medium text-[#62527A]">
                            {item.category}
                        </span>

                        {done && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F0E8] px-2.5 py-1 text-[11px] text-[#64836D]">
                                <CheckCircle2 size={12} />
                                انجام‌شده
                            </span>
                        )}
                    </div>

                    <h3
                        className={`font-bold leading-7 ${done
                                ? "text-gray-400 line-through"
                                : "text-[#302B36]"
                            }`}
                    >
                        {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-500">
                        {item.description}
                    </p>

                    {item.date && (
                        <p className="mt-3 flex items-center gap-1.5 text-xs text-[#62527A]">
                            <CalendarDays size={14} />
                            {formatDate(item.date)}
                        </p>
                    )}
                </div>

                <button
                    type="button"
                    onClick={onToggle}
                    aria-label={done ? "لغو انجام یادآوری" : "علامت‌گذاری به‌عنوان انجام‌شده"}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition ${done
                            ? "border-[#9EB7A5] bg-[#9EB7A5] text-white"
                            : "border-[#E7E0EB] bg-white text-transparent hover:border-[#62527A] hover:text-[#62527A]"
                        }`}
                >
                    <Check size={17} />
                </button>
            </div>
        </article>
    );
}

function SectionHeading({
    icon,
    title,
    description,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="mb-5 flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F2EEF6] text-[#62527A]">
                {icon}
            </div>

            <div>
                <h2 className="text-lg font-bold text-[#302B36]">
                    {title}
                </h2>
                <p className="mt-1 text-sm leading-7 text-gray-500">
                    {description}
                </p>
            </div>
        </div>
    );
}

export default function RemindersPage() {
    const [profile, setProfile] = useState<HealthProfile | null>(null);
    const [loaded, setLoaded] = useState(false);

    const [doneItems, setDoneItems] = useState<string[]>([]);
    const [customReminders, setCustomReminders] = useState<CustomReminder[]>([]);

    const [notificationPermission, setNotificationPermission] = useState("default");
    const [notificationEnabled, setNotificationEnabled] = useState(false);
    const [notificationTime, setNotificationTime] = useState("09:00");

    const [newTitle, setNewTitle] = useState("");
    const [newDate, setNewDate] = useState("");
    const [newTime, setNewTime] = useState("09:00");
    const [message, setMessage] = useState("");

    useEffect(() => {
        try {
            const savedProfile = localStorage.getItem(PROFILE_KEY);
            if (savedProfile) {
                setProfile(JSON.parse(savedProfile) as HealthProfile);
            }

            const savedDone = localStorage.getItem(DONE_KEY);
            if (savedDone) {
                const parsed = JSON.parse(savedDone);

                if (parsed.date === todayKey() && Array.isArray(parsed.items)) {
                    setDoneItems(parsed.items);
                }
            }

            const savedCustom = localStorage.getItem(CUSTOM_KEY);
            if (savedCustom) {
                const parsed = JSON.parse(savedCustom);
                if (Array.isArray(parsed)) setCustomReminders(parsed);
            }

            const savedTime = localStorage.getItem(TIME_KEY);
            if (savedTime) setNotificationTime(savedTime);

            setNotificationEnabled(
                localStorage.getItem(NOTIFICATION_KEY) === "true"
            );

            if ("Notification" in window) {
                setNotificationPermission(Notification.permission);
            }
        } catch {
            setMessage("خواندن اطلاعات ذخیره‌شده با مشکل روبه‌رو شد.");
        }

        setLoaded(true);
    }, []);

    const statuses = profile?.statuses || [];
    const details = profile?.details || {};

    const isPregnant = statuses.includes("pregnant");
    const isBreastfeeding = statuses.includes("breastfeeding");
    const isPostpartum = statuses.includes("postpartum");
    const isPlanning = statuses.includes("planning");

    const pregnancyWeek = getPregnancyWeek(details.lastPeriod);
    const infantAge = getInfantAgeDays(details.babyBirthDate);

    const vaccineSchedule = useMemo(
        () => getVaccineSchedule(details.babyBirthDate),
        [details.babyBirthDate]
    );

    const allReminders = useMemo(() => {
        const result: Reminder[] = [];

        if (isPregnant) result.push(...pregnancyReminders);
        if (isBreastfeeding) result.push(...breastfeedingReminders);
        if (isPostpartum) result.push(...postpartumReminders);
        if (isPlanning) result.push(...planningReminders);

        return result;
    }, [isPregnant, isBreastfeeding, isPostpartum, isPlanning]);

    const vaccineReminders: Reminder[] = vaccineSchedule.map((vaccine) => {
        const date = dateToKey(vaccine.date);
        const today = todayKey();

        let description = vaccine.description;

        if (date < today) {
            description += " تاریخ این مرحله گذشته است؛ کارت واکسین را با کارمند صحی بررسی کنید.";
        } else if (date === today) {
            description += " امروز زمان بررسی این نوبت است.";
        }

        return {
            id: `vaccine-${vaccine.id}`,
            title: vaccine.title,
            description,
            category: "واکسین طفل",
            icon: "vaccine",
            date,
        };
    });

    const toggleDone = useCallback((id: string) => {
        setDoneItems((previous) => {
            const next = previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id];

            localStorage.setItem(
                DONE_KEY,
                JSON.stringify({
                    date: todayKey(),
                    items: next,
                })
            );

            return next;
        });
    }, []);

    const enableNotifications = async () => {
        if (!("Notification" in window)) {
            setMessage("مرورگر شما از اعلان‌های وب پشتیبانی نمی‌کند.");
            return;
        }

        try {
            const permission = await Notification.requestPermission();
            setNotificationPermission(permission);

            if (permission === "granted") {
                setNotificationEnabled(true);
                localStorage.setItem(NOTIFICATION_KEY, "true");
                setMessage("اعلان‌های مادر فعال شد.");
            } else {
                setNotificationEnabled(false);
                localStorage.setItem(NOTIFICATION_KEY, "false");
                setMessage("اجازه اعلان داده نشد. تنظیمات مرورگر را بررسی کنید.");
            }
        } catch {
            setMessage("فعال‌سازی اعلان با مشکل روبه‌رو شد.");
        }
    };

    const disableNotifications = () => {
        setNotificationEnabled(false);
        localStorage.setItem(NOTIFICATION_KEY, "false");
        setMessage("اعلان‌های روزانه غیرفعال شد.");
    };

    const saveNotificationTime = (value: string) => {
        setNotificationTime(value);
        localStorage.setItem(TIME_KEY, value);
        setMessage("زمان یادآوری روزانه ذخیره شد.");
    };

    // بررسی اعلان روزانه و یادآوری‌های شخصی
    useEffect(() => {
        if (
            !loaded ||
            !notificationEnabled ||
            notificationPermission !== "granted" ||
            !("Notification" in window)
        ) {
            return;
        }

        const checkNotifications = () => {
            const now = new Date();
            const currentDate = todayKey();
            const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(
                now.getMinutes()
            ).padStart(2, "0")}`;

            // اعلان روزانه
            if (currentTime === notificationTime) {
                const lastSent = localStorage.getItem(DAILY_SENT_KEY);

                if (
                    lastSent !== currentDate &&
                    (allReminders.length > 0 || customReminders.length > 0)
                ) {
                    new Notification("یادآوری روزانه مادر", {
                        body: "زمان بررسی یادآوری‌های صحی و مراقبت‌های امروز شما رسیده است.",
                        icon: "/icon.svg",
                    });

                    localStorage.setItem(DAILY_SENT_KEY, currentDate);
                }
            }

            // اعلان جداگانه یادآوری‌های شخصی
            const sentRaw = localStorage.getItem(SENT_KEY);
            let sent: string[] = [];

            try {
                sent = sentRaw ? JSON.parse(sentRaw) : [];
                if (!Array.isArray(sent)) sent = [];
            } catch {
                sent = [];
            }

            customReminders.forEach((reminder) => {
                const reminderKey = `${reminder.id}-${reminder.date}-${reminder.time}`;

                if (
                    reminder.date === currentDate &&
                    reminder.time === currentTime &&
                    !sent.includes(reminderKey)
                ) {
                    new Notification("یادآوری شخصی مادر", {
                        body: reminder.title,
                        icon: "/icon.svg",
                    });

                    sent.push(reminderKey);
                }
            });

            localStorage.setItem(SENT_KEY, JSON.stringify(sent));
        };

        checkNotifications();

        const interval = window.setInterval(checkNotifications, 15000);

        return () => window.clearInterval(interval);
    }, [
        loaded,
        notificationEnabled,
        notificationPermission,
        notificationTime,
        allReminders.length,
        customReminders,
    ]);

    const addCustomReminder = () => {
        if (!newTitle.trim() || !newDate) {
            setMessage("لطفاً عنوان و تاریخ یادآوری را وارد کنید.");
            return;
        }

        if (newDate < todayKey()) {
            setMessage("تاریخ یادآوری نمی‌تواند از امروز گذشته باشد.");
            return;
        }

        const reminder: CustomReminder = {
            id: `custom-${Date.now()}`,
            title: newTitle.trim(),
            date: newDate,
            time: newTime,
        };

        const updated = [...customReminders, reminder];

        setCustomReminders(updated);
        localStorage.setItem(CUSTOM_KEY, JSON.stringify(updated));

        setNewTitle("");
        setNewDate("");
        setNewTime("09:00");
        setMessage("یادآوری جدید با موفقیت اضافه شد.");
    };

    const removeCustomReminder = (id: string) => {
        const updated = customReminders.filter((item) => item.id !== id);

        setCustomReminders(updated);
        localStorage.setItem(CUSTOM_KEY, JSON.stringify(updated));
        setMessage("یادآوری حذف شد.");
    };

    const completedCount = allReminders.filter((item) =>
        doneItems.includes(item.id)
    ).length;

    const progress =
        allReminders.length > 0
            ? Math.round((completedCount / allReminders.length) * 100)
            : 0;

    const todayCustomReminders = customReminders.filter(
        (item) => item.date === todayKey()
    );

    const upcomingReminders = customReminders
        .filter((item) => item.date >= todayKey())
        .sort((a, b) =>
            `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
        );

    if (!loaded) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <div className="flex items-center gap-3 text-[#62527A]">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#AFA0C8] border-t-[#62527A]" />
                    در حال بارگذاری یادآوری‌ها...
                </div>
            </div>
        );
    }

    return (
        <div dir="rtl" className="mx-auto max-w-7xl space-y-7 pb-10">

            {/* Header */}
            <section className="relative overflow-hidden rounded-[30px] bg-[#62527A] p-6 text-white shadow-sm sm:p-9">
                <div className="pointer-events-none absolute -left-12 -top-16 h-56 w-56 rounded-full bg-white/5" />
                <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/5" />

                <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
                    <div className="max-w-2xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white/90">
                            <Sparkles size={14} />
                            مرکز مراقبت و پیگیری مادر
                        </div>

                        <h1 className="text-2xl font-bold leading-relaxed sm:text-3xl">
                            مراقبت امروز شما
                        </h1>

                        <p className="mt-3 text-sm leading-8 text-white/80">
                            کارهای صحی و مراقبتی خود را منظم پیگیری کنید.
                            یادآوری‌های این صفحه مطابق وضعیت ثبت‌شده شما نمایش داده می‌شوند.
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-white/80">
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                                <CalendarDays size={14} />
                                {new Date().toLocaleDateString("fa-AF", {
                                    weekday: "long",
                                    day: "numeric",
                                    month: "long",
                                })}
                            </span>

                            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                                <Bell size={14} />
                                یادآوری‌های شخصی و صحی
                            </span>
                        </div>
                    </div>

                    <div className="flex h-24 w-24 shrink-0 items-center justify-center self-start rounded-[28px] border border-white/15 bg-white/10 sm:h-28 sm:w-28 sm:self-center">
                        <BellRing size={45} strokeWidth={1.4} />
                    </div>
                </div>
            </section>

            {/* Profile missing */}
            {statuses.length === 0 && (
                <section className="rounded-3xl border border-[#EEE9F1] bg-white p-7 text-center shadow-sm">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F2EEF6] text-[#62527A]">
                        <Heart size={30} />
                    </div>

                    <h2 className="text-lg font-bold text-[#302B36]">
                        وضعیت صحی شما هنوز ثبت نشده است
                    </h2>

                    <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-gray-500">
                        برای نمایش یادآوری‌های مناسب، ابتدا وضعیت صحی خود را در پروفایل مادر ثبت کنید.
                    </p>

                    <a
                        href="/dashboard/pregnancy"
                        className="mt-5 inline-flex items-center justify-center rounded-xl bg-[#62527A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#514263]"
                    >
                        ثبت وضعیت صحی
                    </a>
                </section>
            )}

            {/* Statistics */}
            {statuses.length > 0 && (
                <>
                    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500">یادآوری‌های صحی</span>
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2EEF6] text-[#62527A]">
                                    <Bell size={19} />
                                </span>
                            </div>
                            <p className="mt-4 text-3xl font-bold text-[#302B36]">
                                {allReminders.length}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">بر اساس وضعیت شما</p>
                        </div>

                        <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500">انجام‌شده</span>
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EB] text-[#78977F]">
                                    <CheckCircle2 size={19} />
                                </span>
                            </div>
                            <p className="mt-4 text-3xl font-bold text-[#78977F]">
                                {completedCount}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">کارهای تکمیل‌شده امروز</p>
                        </div>

                        <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500">یادآوری شخصی امروز</span>
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F1E9] text-[#A17A4B]">
                                    <CalendarCheck size={19} />
                                </span>
                            </div>
                            <p className="mt-4 text-3xl font-bold text-[#302B36]">
                                {todayCustomReminders.length}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">یادآوری‌های تنظیم‌شده</p>
                        </div>

                        <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500">پیشرفت امروز</span>
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2EEF6] text-[#62527A]">
                                    <HeartPulse size={19} />
                                </span>
                            </div>
                            <p className="mt-4 text-3xl font-bold text-[#62527A]">
                                {progress}%
                            </p>
                            <p className="mt-1 text-xs text-gray-400">میزان تکمیل مراقبت‌ها</p>
                        </div>
                    </section>

                    {/* Progress */}
                    <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 shadow-sm sm:p-6">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="font-bold text-[#302B36]">
                                    پیشرفت مراقبت‌های امروز
                                </h2>
                                <p className="mt-1 text-xs text-gray-400">
                                    هر کار را پس از انجام‌شدن علامت بزنید.
                                </p>
                            </div>

                            <span className="rounded-full bg-[#F2EEF6] px-3 py-1.5 text-sm font-semibold text-[#62527A]">
                                {completedCount} از {allReminders.length}
                            </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-[#F0ECF3]">
                            <div
                                className="h-full rounded-full bg-[#9EB7A5] transition-all duration-500"
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                        <p className="mt-3 text-xs text-gray-400">
                            {progress === 100
                                ? "آفرین! تمام یادآوری‌های صحی امروز را تکمیل کردید."
                                : "با تکمیل یادآوری‌ها، پیشرفت روزانه شما بیشتر می‌شود."}
                        </p>
                    </section>

                    {/* Pregnancy */}
                    {isPregnant && (
                        <section className="space-y-5">
                            <SectionHeading
                                icon={<HeartPulse size={22} />}
                                title="مراقبت‌های دوران بارداری"
                                description={
                                    pregnancyWeek !== null
                                        ? `سن تقریبی بارداری شما ${pregnancyWeek} هفته است. یادآوری‌های زیر برای پیگیری مراقبت‌های این دوران نمایش داده می‌شوند.`
                                        : "یادآوری‌های مهم برای مراقبت از مادر در دوران بارداری."
                                }
                            />

                            <div className="grid gap-4 md:grid-cols-2">
                                {pregnancyReminders.map((item) => (
                                    <ReminderCard
                                        key={item.id}
                                        item={item}
                                        done={doneItems.includes(item.id)}
                                        onToggle={() => toggleDone(item.id)}
                                    />
                                ))}
                            </div>

                            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                                <div className="flex items-start gap-3">
                                    <ShieldAlert className="mt-1 shrink-0 text-amber-700" size={23} />
                                    <div>
                                        <h3 className="font-bold text-amber-900">
                                            علایم خطر در دوران بارداری
                                        </h3>
                                        <p className="mt-2 text-sm leading-7 text-amber-900">
                                            خون‌ریزی، سردرد شدید، تاری دید، تشنج، درد شدید شکم، تب،
                                            دشواری تنفس یا کاهش محسوس حرکات جنین را جدی بگیرید.
                                            در صورت مشاهده این علایم، فوراً به مرکز صحی مراجعه کنید.
                                            منتظر اعلان برنامه نمانید.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Breastfeeding */}
                    {isBreastfeeding && (
                        <section className="space-y-5">
                            <SectionHeading
                                icon={<Milk size={22} />}
                                title="مراقبت‌های دوران شیردهی"
                                description={
                                    infantAge !== null && infantAge >= 0
                                        ? `سن طفل شما تقریباً ${infantAge} روز است. یادآوری‌های زیر برای مراقبت از مادر و طفل نمایش داده می‌شوند.`
                                        : "راهنمای مراقبت از مادر شیرده و طفل."
                                }
                            />

                            <div className="grid gap-4 md:grid-cols-2">
                                {breastfeedingReminders.map((item) => (
                                    <ReminderCard
                                        key={item.id}
                                        item={item}
                                        done={doneItems.includes(item.id)}
                                        onToggle={() => toggleDone(item.id)}
                                    />
                                ))}
                            </div>

                            <div className="rounded-2xl border border-[#E5DDEC] bg-[#F7F3FA] p-5">
                                <div className="flex items-start gap-3">
                                    <Baby className="mt-1 shrink-0 text-[#62527A]" size={22} />
                                    <div>
                                        <h3 className="font-bold text-[#62527A]">
                                            نکته مهم درباره تغذیه طفل
                                        </h3>
                                        <p className="mt-2 text-sm leading-7 text-[#62527A]">
                                            در شش ماه اول زندگی، شیر مادر غذای اصلی طفل است.
                                            از شش ماهگی غذای کمکی مناسب و ایمن را آغاز کنید و
                                            شیردهی را تا دو سال یا بیشتر ادامه دهید.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Postpartum */}
                    {isPostpartum && (
                        <section className="space-y-5">
                            <SectionHeading
                                icon={<Heart size={22} />}
                                title="مراقبت‌های پس از ولادت"
                                description="برای بهبود مادر و مراقبت از سلامت او پس از ولادت."
                            />

                            <div className="grid gap-4 md:grid-cols-2">
                                {postpartumReminders.map((item) => (
                                    <ReminderCard
                                        key={item.id}
                                        item={item}
                                        done={doneItems.includes(item.id)}
                                        onToggle={() => toggleDone(item.id)}
                                    />
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Planning */}
                    {isPlanning && (
                        <section className="space-y-5">
                            <SectionHeading
                                icon={<Stethoscope size={22} />}
                                title="آمادگی پیش از بارداری"
                                description="مراقبت‌ها و آمادگی‌های صحی پیش از بارداری."
                            />

                            <div className="grid gap-4 md:grid-cols-2">
                                {planningReminders.map((item) => (
                                    <ReminderCard
                                        key={item.id}
                                        item={item}
                                        done={doneItems.includes(item.id)}
                                        onToggle={() => toggleDone(item.id)}
                                    />
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Vaccines */}
                    {isBreastfeeding && vaccineReminders.length > 0 && (
                        <section className="space-y-5">
                            <SectionHeading
                                icon={<Syringe size={22} />}
                                title="برنامه بررسی واکسین‌های طفل"
                                description="این تاریخ‌ها بر اساس تاریخ تولد ثبت‌شده محاسبه شده‌اند. کارت واکسین را با مرکز صحی بررسی کنید."
                            />

                            <div className="grid gap-4 md:grid-cols-2">
                                {vaccineReminders.map((item) => (
                                    <ReminderCard
                                        key={item.id}
                                        item={item}
                                        done={doneItems.includes(item.id)}
                                        onToggle={() => toggleDone(item.id)}
                                    />
                                ))}
                            </div>

                            <p className="text-xs leading-6 text-gray-400">
                                این فهرست برای یادآوری بررسی کارت واکسین است، نه تأیید دریافت واکسین.
                                زمان و نوع واکسین را مطابق کارت طفل و برنامه جاری مرکز صحی تأیید کنید.
                            </p>
                        </section>
                    )}
                </>
            )}

            {/* Notification settings */}
            <section className="overflow-hidden rounded-3xl border border-[#EEE9F1] bg-white shadow-sm">
                <div className="border-b border-[#F0ECF3] p-5 sm:p-7">
                    <SectionHeading
                        icon={<BellRing size={22} />}
                        title="تنظیم اعلان‌ها"
                        description="ساعت اعلان روزانه را تعیین کنید و اجازه ارسال اعلان مرورگر را فعال سازید."
                    />

                    <div className="grid gap-5 md:grid-cols-2">
                        <div className="rounded-2xl bg-[#FBF9F6] p-5">
                            <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#302B36]">
                                <Clock size={17} className="text-[#62527A]" />
                                ساعت یادآوری روزانه
                            </label>

                            <input
                                type="time"
                                value={notificationTime}
                                onChange={(e) => saveNotificationTime(e.target.value)}
                                className="w-full rounded-xl border border-[#E7E0EB] bg-white px-4 py-3 text-[#302B36] outline-none transition focus:border-[#62527A] focus:ring-2 focus:ring-[#62527A]/10"
                            />

                            <p className="mt-3 text-xs leading-6 text-gray-400">
                                در این ساعت یک اعلان روزانه برای بررسی مراقبت‌های شما نمایش داده می‌شود.
                            </p>
                        </div>

                        <div className="flex flex-col justify-between rounded-2xl bg-[#F7F3FA] p-5">
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${notificationEnabled
                                            ? "bg-[#E5F0E7] text-[#6E9277]"
                                            : "bg-white text-[#62527A]"
                                        }`}>
                                        {notificationEnabled ? <BellRing size={18} /> : <BellOff size={18} />}
                                    </span>

                                    <div>
                                        <h3 className="font-bold text-[#302B36]">
                                            وضعیت اعلان
                                        </h3>
                                        <p className="mt-0.5 text-xs text-gray-500">
                                            {notificationEnabled ? "اعلان‌ها فعال هستند" : "اعلان‌ها غیرفعال هستند"}
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-4 text-xs leading-6 text-[#62527A]">
                                    {notificationPermission === "granted"
                                        ? "مرورگر اجازه ارسال اعلان را داده است."
                                        : notificationPermission === "denied"
                                            ? "اعلان‌ها در تنظیمات مرورگر مسدود شده‌اند."
                                            : "برای دریافت اعلان، اجازه مرورگر را فعال کنید."}
                                </p>
                            </div>

                            {notificationEnabled ? (
                                <button
                                    type="button"
                                    onClick={disableNotifications}
                                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8CDE1] bg-white px-5 py-3 text-sm font-semibold text-[#62527A] transition hover:bg-[#F2EEF6]"
                                >
                                    <BellOff size={17} />
                                    غیرفعال‌کردن اعلان
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={enableNotifications}
                                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#62527A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#514263]"
                                >
                                    <Bell size={17} />
                                    فعال‌سازی اعلان
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-start gap-3 bg-[#FBF9F6] p-5 sm:px-7">
                    <Info className="mt-0.5 shrink-0 text-[#62527A]" size={19} />
                    <p className="text-xs leading-7 text-gray-500">
                        اعلان‌ها در این نسخه تا زمانی بررسی می‌شوند که صفحه مادر باز باشد
                        و مرورگر اجازه اعلان داده باشد. برای دریافت اعلان در زمان بسته‌بودن
                        سایت، باید در مرحله بعد سیستم Push Notification و Service Worker
                        تنظیم شود.
                    </p>
                </div>
            </section>

            {/* Custom reminder form */}
            <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 shadow-sm sm:p-7">
                <SectionHeading
                    icon={<CalendarDays size={22} />}
                    title="یادآوری شخصی جدید"
                    description="برای نوبت داکتر، آزمایش، واکسین یا کارهای مراقبتی خود یادآوری بسازید."
                />

                <div className="grid gap-4 md:grid-cols-2">
                    <label className="md:col-span-2">
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            عنوان یادآوری
                        </span>
                        <input
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            placeholder="مثلاً مراجعه به داکتر یا انجام آزمایش"
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 text-sm outline-none transition focus:border-[#62527A] focus:ring-2 focus:ring-[#62527A]/10"
                        />
                    </label>

                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            تاریخ یادآوری
                        </span>
                        <input
                            type="date"
                            value={newDate}
                            min={todayKey()}
                            onChange={(e) => setNewDate(e.target.value)}
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 text-sm outline-none transition focus:border-[#62527A]"
                        />
                    </label>

                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            ساعت یادآوری
                        </span>
                        <input
                            type="time"
                            value={newTime}
                            onChange={(e) => setNewTime(e.target.value)}
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 text-sm outline-none transition focus:border-[#62527A]"
                        />
                    </label>

                    <div className="md:col-span-2">
                        <button
                            type="button"
                            onClick={addCustomReminder}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#514263] sm:w-auto"
                        >
                            <Plus size={18} />
                            افزودن یادآوری
                        </button>
                    </div>
                </div>
            </section>

            {/* Custom reminders list */}
            <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="font-bold text-[#302B36]">
                            یادآوری‌های شخصی شما
                        </h2>
                        <p className="mt-1 text-xs text-gray-400">
                            تاریخ و ساعت یادآوری‌هایی که خودتان ثبت کرده‌اید.
                        </p>
                    </div>

                    <span className="rounded-full bg-[#F2EEF6] px-3 py-1.5 text-xs font-semibold text-[#62527A]">
                        {upcomingReminders.length} یادآوری
                    </span>
                </div>

                {upcomingReminders.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#DDD4E5] bg-[#FBF9F6] px-5 py-9 text-center">
                        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2EEF6] text-[#62527A]">
                            <CalendarCheck size={23} />
                        </div>
                        <p className="font-semibold text-[#302B36]">
                            هنوز یادآوری شخصی ندارید
                        </p>
                        <p className="mt-2 text-xs leading-6 text-gray-400">
                            از فورم بالا برای افزودن نخستین یادآوری خود استفاده کنید.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {upcomingReminders.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#EEE9F1] bg-[#FBF9F6] p-4 transition hover:border-[#D5C9DF] sm:flex-row sm:items-center"
                            >
                                <div className="flex min-w-0 items-start gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#62527A]">
                                        <CalendarDays size={20} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="font-semibold text-[#302B36]">
                                            {item.title}
                                        </p>

                                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                                            <span className="flex items-center gap-1.5">
                                                <CalendarDays size={13} />
                                                {formatDate(item.date)}
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <Clock size={13} />
                                                {item.time}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => removeCustomReminder(item.id)}
                                    aria-label="حذف یادآوری"
                                    className="flex items-center justify-center gap-2 self-end rounded-xl border border-red-100 bg-white px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-50 sm:self-center"
                                >
                                    <Trash2 size={15} />
                                    حذف
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Message */}
            {message && (
                <div className="flex items-start justify-between gap-3 rounded-2xl border border-[#E5DDEC] bg-[#F7F3FA] p-4 text-sm text-[#62527A]">
                    <div className="flex items-start gap-2">
                        <Info className="mt-0.5 shrink-0" size={17} />
                        <p className="leading-6">{message}</p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMessage("")}
                        aria-label="بستن پیام"
                        className="shrink-0 rounded-lg p-1 hover:bg-white/70"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}

            {/* Health note */}
            <div className="rounded-2xl bg-[#F2EEF6] p-5">
                <div className="flex items-start gap-3">
                    <CircleAlert className="mt-1 shrink-0 text-[#62527A]" size={20} />
                    <p className="text-sm leading-7 text-[#62527A]">
                        یادآوری‌های این صفحه برای آموزش و پیگیری مراقبت‌ها هستند و
                        جایگزین نسخه داکتر یا برنامه رسمی واکسین نمی‌شوند. در صورت
                        مشاهده علایم خطر، فوراً به مرکز صحی مراجعه کنید.
                    </p>
                </div>
            </div>
        </div>
    );
}
