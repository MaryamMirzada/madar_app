
"use client";

import { useEffect, useMemo, useState } from "react";
import {
    Bell,
    BellRing,
    CalendarDays,
    Check,
    CheckCircle2,
    Clock,
    Heart,
    Info,
    Milk,
    Plus,
    ShieldAlert,
    Stethoscope,
    Syringe,
    Trash2,
    Pill,
    Baby,
    Utensils,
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

const todayKey = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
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
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const daysBetween = (first: Date, second: Date) =>
    Math.floor(
        (second.getTime() - first.getTime()) / (1000 * 60 * 60 * 24)
    );

function getPregnancyWeek(lastPeriod?: string) {
    if (!lastPeriod) return null;

    const start = new Date(`${lastPeriod}T00:00:00`);
    const today = new Date();

    if (Number.isNaN(start.getTime())) return null;

    const days = daysBetween(start, today);

    if (days < 0 || days > 315) return null;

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

    const schedule = [
        {
            id: "birth",
            title: "واکسین‌های هنگام تولد",
            description: "بررسی کارت واکسین برای واکسین‌های زمان تولد.",
            date: birth,
        },
        {
            id: "6weeks",
            title: "واکسین‌های ۶ هفتگی",
            description: "بررسی نوبت واکسین طفل در مرکز صحی.",
            date: addDays(birth, 42),
        },
        {
            id: "10weeks",
            title: "واکسین‌های ۱۰ هفتگی",
            description: "بررسی نوبت بعدی واکسین طفل.",
            date: addDays(birth, 70),
        },
        {
            id: "14weeks",
            title: "واکسین‌های ۱۴ هفتگی",
            description: "بررسی واکسین‌های نوبت چهارده هفتگی.",
            date: addDays(birth, 98),
        },
        {
            id: "9months",
            title: "واکسین‌های ۹ ماهگی",
            description: "بررسی واکسین‌های این مرحله در کارت واکسین.",
            date: addMonths(birth, 9),
        },
        {
            id: "18months",
            title: "واکسین‌های ۱۸ ماهگی",
            description: "بررسی نوبت واکسین‌های ۱۸ ماهگی.",
            date: addMonths(birth, 18),
        },
    ];

    return schedule;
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
        <div
            className={`rounded-2xl border p-5 transition ${done
                    ? "border-[#DDE9DF] bg-[#F7FAF7]"
                    : "border-[#EEE9F1] bg-white"
                }`}
        >
            <div className="flex items-start gap-4">
                <button
                    onClick={onToggle}
                    type="button"
                    aria-label="تغییر وضعیت یادآوری"
                    className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition ${done
                            ? "border-[#9EB7A5] bg-[#9EB7A5] text-white"
                            : "border-gray-300 bg-white text-transparent hover:border-[#62527A]"
                        }`}
                >
                    <Check size={17} />
                </button>

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3
                            className={`font-bold ${done
                                    ? "text-gray-400 line-through"
                                    : "text-[#302B36]"
                                }`}
                        >
                            {item.title}
                        </h3>

                        {item.date && (
                            <span className="rounded-full bg-[#F2EEF6] px-3 py-1 text-xs text-[#62527A]">
                                {formatDate(item.date)}
                            </span>
                        )}
                    </div>

                    <p className="mt-2 text-sm leading-7 text-gray-500">
                        {item.description}
                    </p>
                </div>
            </div>
        </div>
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
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F2EEF6] text-[#62527A]">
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
    const [customReminders, setCustomReminders] = useState<
        CustomReminder[]
    >([]);

    const [notificationPermission, setNotificationPermission] =
        useState("default");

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

                if (
                    parsed.date === todayKey() &&
                    Array.isArray(parsed.items)
                ) {
                    setDoneItems(parsed.items);
                }
            }

            const savedCustom = localStorage.getItem(CUSTOM_KEY);

            if (savedCustom) {
                setCustomReminders(JSON.parse(savedCustom));
            }

            const savedTime = localStorage.getItem(TIME_KEY);

            if (savedTime) {
                setNotificationTime(savedTime);
            }

            const savedEnabled = localStorage.getItem(NOTIFICATION_KEY);

            if (savedEnabled === "true") {
                setNotificationEnabled(true);
            }

            if ("Notification" in window) {
                setNotificationPermission(
                    Notification.permission
                );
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

    const pregnancyReminders: Reminder[] = [
        {
            id: "pregnancy-iron-folic",
            title: "یادآوری مکمل آهن و فولیک‌اسید",
            description:
                "اگر این مکمل برای شما تجویز شده است، طبق مقدار و زمان تعیین‌شده توسط داکتر یا کارمند صحی مصرف کنید.",
            category: "مکمل‌ها",
            icon: "pill",
        },
        {
            id: "pregnancy-calcium",
            title: "یادآوری کلسیم",
            description:
                "اگر کارمند صحی مصرف کلسیم را برای شما توصیه کرده است، طبق دستور او مصرف کنید. ضرورت آن برای همه مادران یکسان نیست.",
            category: "مکمل‌ها",
            icon: "pill",
        },
        {
            id: "pregnancy-visit",
            title: "پیگیری معاینات دوران بارداری",
            description:
                "برای بررسی فشار خون، وضعیت مادر، رشد جنین و آزمایش‌های مورد نیاز، نوبت معاینه خود را با مرکز صحی تنظیم کنید.",
            category: "معاینات",
            icon: "doctor",
        },
        {
            id: "pregnancy-vaccine",
            title: "بررسی واکسین کزاز مادر",
            description:
                "کارت واکسین قبلی خود را به مرکز صحی ببرید تا مشخص شود آیا واکسین Td لازم دارید و نوبت بعدی چه زمانی است.",
            category: "واکسین",
            icon: "vaccine",
        },
        {
            id: "pregnancy-food",
            title: "توجه به تغذیه و آب کافی",
            description:
                "غذای متنوع و سالم مصرف کنید و در طول روز به نوشیدن آب کافی توجه داشته باشید.",
            category: "مراقبت روزانه",
            icon: "food",
        },
        {
            id: "pregnancy-danger",
            title: "آگاهی از علایم خطر بارداری",
            description:
                "در صورت خون‌ریزی، سردرد شدید، تاری دید، تشنج، درد شدید شکم، دشواری تنفس یا کاهش محسوس حرکات جنین، فوراً کمک صحی بگیرید.",
            category: "علایم خطر",
            icon: "warning",
        },
    ];

    const breastfeedingReminders: Reminder[] = [
        {
            id: "breastfeeding-demand",
            title: "شیردهی مطابق نیاز طفل",
            description:
                "طفل را مطابق نشانه‌های گرسنگی و نیازش، در روز و شب شیر بدهید.",
            category: "شیردهی",
            icon: "milk",
        },
        {
            id: "breastfeeding-position",
            title: "توجه به وضعیت درست شیردهی",
            description:
                "هنگام شیر دادن، بدن طفل را نزدیک خود نگه دارید و مطمئن شوید که گرفتن سینه برای طفل راحت است.",
            category: "شیردهی",
            icon: "milk",
        },
        {
            id: "breastfeeding-food",
            title: "تغذیه مناسب مادر",
            description:
                "غذای متنوع، آب کافی و استراحت مناسب را در برنامه روزانه خود قرار دهید.",
            category: "مراقبت مادر",
            icon: "food",
        },
        {
            id: "breastfeeding-growth",
            title: "پیگیری رشد طفل",
            description:
                "وزن و قد طفل را در معاینات منظم ثبت کنید و روند رشد را با کارمند صحی بررسی نمایید.",
            category: "رشد طفل",
            icon: "baby",
        },
        {
            id: "breastfeeding-vaccine",
            title: "بررسی کارت واکسین طفل",
            description:
                "کارت واکسین طفل را بررسی کنید و نوبت‌های بعدی را از مرکز صحی بپرسید.",
            category: "واکسین",
            icon: "vaccine",
        },
        {
            id: "breastfeeding-six-months",
            title: "توجه به تغذیه تکمیلی",
            description:
                "در شش ماه اول، شیر مادر غذای اصلی طفل است. از شش ماهگی، غذای کمکی مناسب و ایمن را آغاز کنید و شیردهی را ادامه دهید.",
            category: "تغذیه طفل",
            icon: "food",
        },
    ];

    const postpartumReminders: Reminder[] = [
        {
            id: "postpartum-checkup",
            title: "معاینه پس از ولادت",
            description:
                "برای بررسی خون‌ریزی، فشار خون، درد، بهبود زخم و وضعیت عمومی خود به مرکز صحی مراجعه کنید.",
            category: "معاینات",
            icon: "doctor",
        },
        {
            id: "postpartum-rest",
            title: "استراحت و تغذیه مادر",
            description:
                "تا حد امکان استراحت کنید، غذای متنوع بخورید و از خانواده برای مراقبت از طفل کمک بگیرید.",
            category: "مراقبت مادر",
            icon: "food",
        },
        {
            id: "postpartum-danger",
            title: "توجه به علایم خطر پس از ولادت",
            description:
                "خون‌ریزی شدید، تب، سردرد شدید، تاری دید، دشواری تنفس، درد شدید یا افکار آسیب‌رساندن به خود نیازمند کمک فوری صحی است.",
            category: "علایم خطر",
            icon: "warning",
        },
    ];

    const planningReminders: Reminder[] = [
        {
            id: "planning-checkup",
            title: "معاینه پیش از بارداری",
            description:
                "برای بررسی وضعیت عمومی صحت، بیماری‌های قبلی و آمادگی برای بارداری با کارمند صحی مشوره کنید.",
            category: "معاینات",
            icon: "doctor",
        },
        {
            id: "planning-folic",
            title: "مشوره درباره فولیک‌اسید",
            description:
                "درباره شروع فولیک‌اسید پیش از بارداری و مقدار مناسب آن با کارمند صحی مشوره کنید.",
            category: "مکمل‌ها",
            icon: "pill",
        },
        {
            id: "planning-medicine",
            title: "بررسی دواها و واکسین‌ها",
            description:
                "درباره دواهای مصرفی و وضعیت واکسین‌های خود پیش از بارداری مشوره بگیرید.",
            category: "مراقبت صحی",
            icon: "vaccine",
        },
        {
            id: "planning-food",
            title: "تغذیه و سبک زندگی سالم",
            description:
                "تغذیه متوازن، خواب کافی و فعالیت بدنی مناسب را در برنامه خود قرار دهید.",
            category: "مراقبت روزانه",
            icon: "food",
        },
    ];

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
            description +=
                " تاریخ این مرحله گذشته است؛ کارت واکسین را با کارمند صحی بررسی کنید.";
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

    const toggleDone = (id: string) => {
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
    };

    const enableNotifications = async () => {
        if (!("Notification" in window)) {
            setMessage("مرورگر شما از اعلان‌های وب پشتیبانی نمی‌کند.");
            return;
        }

        const permission = await Notification.requestPermission();

        setNotificationPermission(permission);

        if (permission === "granted") {
            setNotificationEnabled(true);
            localStorage.setItem(NOTIFICATION_KEY, "true");
            setMessage("اجازه اعلان فعال شد.");
        } else {
            setNotificationEnabled(false);
            localStorage.setItem(NOTIFICATION_KEY, "false");
            setMessage("اجازه اعلان داده نشد.");
        }
    };

    const disableNotifications = () => {
        setNotificationEnabled(false);
        localStorage.setItem(NOTIFICATION_KEY, "false");
        setMessage("یادآوری اعلان مرورگر غیرفعال شد.");
    };

    const saveNotificationTime = (value: string) => {
        setNotificationTime(value);
        localStorage.setItem(TIME_KEY, value);
        setMessage("زمان یادآوری ذخیره شد.");
    };

    useEffect(() => {
        if (!loaded || !notificationEnabled || notificationPermission !== "granted") {
            return;
        }

        const checkNotification = () => {
            const now = new Date();
            const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(
                now.getMinutes()
            ).padStart(2, "0")}`;

            if (currentTime !== notificationTime) return;

            const lastSent = localStorage.getItem(
                "madar-notification-last-date"
            );

            if (lastSent === todayKey()) return;

            if (allReminders.length === 0 && customReminders.length === 0) {
                return;
            }

            new Notification("یادآوری روزانه مادر", {
                body: "زمان بررسی یادآوری‌های صحی و مراقبت‌های امروز شما رسیده است.",
                icon: "/icon.svg",
            });

            localStorage.setItem(
                "madar-notification-last-date",
                todayKey()
            );
        };

        checkNotification();

        const interval = window.setInterval(
            checkNotification,
            20000
        );

        return () => window.clearInterval(interval);
    }, [
        loaded,
        notificationEnabled,
        notificationPermission,
        notificationTime,
        allReminders.length,
        customReminders.length,
    ]);

    const addCustomReminder = () => {
        if (!newTitle.trim() || !newDate) {
            setMessage("عنوان و تاریخ یادآوری را وارد کنید.");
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
        setMessage("یادآوری جدید اضافه شد.");
    };

    const removeCustomReminder = (id: string) => {
        const updated = customReminders.filter(
            (item) => item.id !== id
        );

        setCustomReminders(updated);
        localStorage.setItem(CUSTOM_KEY, JSON.stringify(updated));
    };

    const completedCount = allReminders.filter((item) =>
        doneItems.includes(item.id)
    ).length;

    const progress =
        allReminders.length > 0
            ? Math.round((completedCount / allReminders.length) * 100)
            : 0;

    if (!loaded) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center text-[#62527A]">
                در حال بارگذاری یادآوری‌ها...
            </div>
        );
    }

    return (
        <div dir="rtl" className="mx-auto max-w-7xl space-y-8">
            <div className="rounded-3xl bg-[#62527A] p-6 text-white sm:p-8">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-sm text-white/80">
                            <BellRing size={18} />
                            مرکز یادآوری‌های مادر
                        </div>

                        <h1 className="text-2xl font-bold sm:text-3xl">
                            مراقبت امروز شما
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm leading-8 text-white/80">
                            یادآوری‌های صحی و مراقبتی مطابق وضعیت ثبت‌شده شما،
                            برای کمک به پیگیری بهتر سلامت مادر و طفل.
                        </p>
                    </div>

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                        <Bell size={32} />
                    </div>
                </div>
            </div>

            {statuses.length === 0 ? (
                <div className="rounded-3xl border border-[#EEE9F1] bg-white p-7 text-center">
                    <Heart className="mx-auto mb-4 text-[#62527A]" size={35} />
                    <h2 className="text-lg font-bold text-[#302B36]">
                        هنوز وضعیت صحی شما ثبت نشده است
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-gray-500">
                        برای نمایش یادآوری‌های مناسب، ابتدا وضعیت صحی خود را
                        ثبت کنید.
                    </p>
                    <a
                        href="/dashboard/pregnancy"
                        className="mt-5 inline-flex rounded-xl bg-[#62527A] px-6 py-3 text-sm font-semibold text-white"
                    >
                        ثبت وضعیت صحی
                    </a>
                </div>
            ) : (
                <>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
                            <p className="text-sm text-gray-500">
                                یادآوری‌های امروز
                            </p>
                            <p className="mt-2 text-3xl font-bold text-[#302B36]">
                                {allReminders.length}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
                            <p className="text-sm text-gray-500">
                                انجام‌شده
                            </p>
                            <p className="mt-2 text-3xl font-bold text-[#9EB7A5]">
                                {completedCount}
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
                            <p className="text-sm text-gray-500">
                                پیشرفت مراقبت امروز
                            </p>
                            <p className="mt-2 text-3xl font-bold text-[#62527A]">
                                {progress}%
                            </p>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5 sm:p-6">
                        <div className="mb-3 flex items-center justify-between">
                            <h2 className="font-bold text-[#302B36]">
                                پیشرفت کارهای امروز
                            </h2>
                            <span className="text-sm text-[#62527A]">
                                {completedCount} از {allReminders.length}
                            </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-[#F0ECF3]">
                            <div
                                className="h-full rounded-full bg-[#9EB7A5] transition-all"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>

                    {isPregnant && (
                        <section className="space-y-5">
                            <SectionHeading
                                icon={<HeartPulseIcon />}
                                title="یادآوری‌های دوران بارداری"
                                description={
                                    pregnancyWeek !== null
                                        ? `سن تقریبی بارداری شما ${pregnancyWeek} هفته است. این یادآوری‌ها برای پیگیری مراقبت‌های این دوران نمایش داده می‌شوند.`
                                        : "یادآوری‌های عمومی مراقبت از مادر در دوران بارداری."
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
                                <div className="flex gap-3">
                                    <ShieldAlert
                                        className="shrink-0 text-amber-700"
                                        size={23}
                                    />
                                    <div>
                                        <h3 className="font-bold text-amber-900">
                                            علایم خطر در دوران بارداری
                                        </h3>
                                        <p className="mt-2 text-sm leading-7 text-amber-900">
                                            خون‌ریزی، سردرد شدید، تاری دید،
                                            تشنج، درد شدید شکم، تب، دشواری
                                            تنفس یا کاهش محسوس حرکات جنین را
                                            جدی بگیرید. در صورت مشاهده این
                                            علایم، فوراً به مرکز صحی مراجعه
                                            کنید و منتظر اعلان برنامه نمانید.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}

                    {isBreastfeeding && (
                        <section className="space-y-5">
                            <SectionHeading
                                icon={<Milk size={22} />}
                                title="یادآوری‌های دوران شیردهی"
                                description={
                                    infantAge !== null && infantAge >= 0
                                        ? `سن طفل شما تقریباً ${infantAge} روز است. راهنمایی‌های زیر برای مراقبت از مادر و طفل نمایش داده می‌شوند.`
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
                                <h3 className="font-bold text-[#62527A]">
                                    نکته مهم درباره تغذیه طفل
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-[#62527A]">
                                    WHO توصیه می‌کند طفل در شش ماه اول زندگی
                                    به‌صورت انحصاری با شیر مادر تغذیه شود؛ از
                                    شش ماهگی غذای کمکی مناسب آغاز گردد و
                                    شیردهی تا دو سال یا بیشتر ادامه یابد.
                                </p>
                            </div>
                        </section>
                    )}

                    {isPostpartum && (
                        <section className="space-y-5">
                            <SectionHeading
                                icon={<Heart size={22} />}
                                title="یادآوری‌های پس از ولادت"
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

                    {isPlanning && (
                        <section className="space-y-5">
                            <SectionHeading
                                icon={<Stethoscope size={22} />}
                                title="یادآوری‌های پیش از بارداری"
                                description="آمادگی صحی و مراقبت‌های لازم پیش از بارداری."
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

                    {isBreastfeeding && vaccineReminders.length > 0 && (
                        <section className="space-y-5">
                            <SectionHeading
                                icon={<Syringe size={22} />}
                                title="برنامه بررسی واکسین‌های طفل"
                                description="نوبت‌های زیر بر اساس تاریخ تولد ثبت‌شده محاسبه شده‌اند. کارت واکسین را با مرکز صحی بررسی کنید."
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

                            <p className="text-xs leading-6 text-gray-500">
                                این فهرست برای یادآوری بررسی کارت واکسین است،
                                نه تأیید دریافت واکسین. زمان و نوع واکسین را
                                مطابق کارت طفل و برنامه جاری مرکز صحی تأیید کنید.
                            </p>
                        </section>
                    )}
                </>
            )}

            <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-7">
                <SectionHeading
                    icon={<BellRing size={22} />}
                    title="تنظیم اعلان‌های روزانه"
                    description="برای دریافت اعلان مرورگر، اجازه ارسال نوتیفیکیشن را فعال کنید."
                />

                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-md">
                        <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                            ساعت یادآوری روزانه
                        </label>
                        <input
                            type="time"
                            value={notificationTime}
                            onChange={(e) =>
                                saveNotificationTime(e.target.value)
                            }
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                        />
                        <p className="mt-2 text-xs leading-6 text-gray-400">
                            در این نسخه، اعلان روزانه در ساعت انتخاب‌شده
                            بررسی می‌شود.
                        </p>
                    </div>

                    {notificationEnabled ? (
                        <button
                            onClick={disableNotifications}
                            className="rounded-xl border border-[#E7E0EB] px-6 py-3 font-semibold text-[#62527A] hover:bg-[#F7F3FA]"
                        >
                            غیرفعال‌کردن اعلان
                        </button>
                    ) : (
                        <button
                            onClick={enableNotifications}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#62527A] px-6 py-3 font-semibold text-white hover:bg-[#514263]"
                        >
                            <Bell size={18} />
                            فعال‌سازی نوتیفیکیشن
                        </button>
                    )}
                </div>

                <div className="mt-5 rounded-xl bg-[#F7F3FA] p-4 text-sm leading-7 text-[#62527A]">
                    وضعیت اعلان:{" "}
                    {notificationPermission === "granted"
                        ? "اجازه مرورگر داده شده است."
                        : notificationPermission === "denied"
                            ? "اعلان‌ها در تنظیمات مرورگر مسدود شده‌اند."
                            : "هنوز اجازه اعلان داده نشده است."}
                </div>

                <p className="mt-3 text-xs leading-6 text-gray-400">
                    توجه: این نسخه تا زمانی اعلان را بررسی می‌کند که صفحه
                    باز باشد و مرورگر اجازه اعلان داده باشد. برای اعلان
                    واقعی حتی وقتی سایت بسته است، در مرحله بعد باید Push
                    Notification و Service Worker را با سرور وصل کنیم.
                </p>
            </section>

            <section className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-7">
                <SectionHeading
                    icon={<CalendarDays size={22} />}
                    title="افزودن یادآوری شخصی"
                    description="برای نوبت داکتر، آزمایش، واکسین یا کارهای مراقبتی خود یادآوری بسازید."
                />

                <div className="grid gap-4 sm:grid-cols-3">
                    <label className="sm:col-span-3">
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            عنوان یادآوری
                        </span>
                        <input
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            placeholder="مثلاً مراجعه به داکتر"
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                        />
                    </label>

                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            تاریخ
                        </span>
                        <input
                            type="date"
                            value={newDate}
                            min={todayKey()}
                            onChange={(e) => setNewDate(e.target.value)}
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                        />
                    </label>

                    <label>
                        <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                            ساعت
                        </span>
                        <input
                            type="time"
                            value={newTime}
                            onChange={(e) => setNewTime(e.target.value)}
                            className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                        />
                    </label>

                    <div className="flex items-end">
                        <button
                            onClick={addCustomReminder}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] px-5 py-3 font-semibold text-white hover:bg-[#514263]"
                        >
                            <Plus size={18} />
                            افزودن یادآوری
                        </button>
                    </div>
                </div>

                {customReminders.length > 0 && (
                    <div className="mt-7 space-y-3">
                        <h3 className="font-bold text-[#302B36]">
                            یادآوری‌های شخصی شما
                        </h3>

                        {customReminders.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col justify-between gap-3 rounded-xl bg-[#FBF9F6] p-4 sm:flex-row sm:items-center"
                            >
                                <div>
                                    <p className="font-semibold text-[#302B36]">
                                        {item.title}
                                    </p>
                                    <p className="mt-1 text-sm text-gray-500">
                                        {formatDate(item.date)} - {item.time}
                                    </p>
                                </div>

                                <button
                                    onClick={() =>
                                        removeCustomReminder(item.id)
                                    }
                                    aria-label="حذف یادآوری"
                                    className="self-start rounded-lg p-2 text-red-500 hover:bg-red-50 sm:self-auto"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {message && (
                <div className="rounded-xl border border-[#E5DDEC] bg-[#F7F3FA] p-4 text-sm text-[#62527A]">
                    {message}
                </div>
            )}

            <div className="rounded-2xl bg-[#F2EEF6] p-5">
                <div className="flex gap-3">
                    <Info className="mt-1 shrink-0 text-[#62527A]" size={21} />
                    <p className="text-sm leading-7 text-[#62527A]">
                        یادآوری‌های این صفحه برای آموزش و پیگیری مراقبت‌ها
                        هستند و جایگزین نسخه داکتر یا برنامه رسمی واکسین
                        نمی‌شوند. در صورت علایم خطر، فوراً به مرکز صحی مراجعه
                        کنید.
                    </p>
                </div>
            </div>
        </div>
    );
}

function HeartPulseIcon() {
    return <Heart size={22} />;
}
