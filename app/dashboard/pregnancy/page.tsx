
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Activity,
    Baby,
    CalendarDays,
    CheckCircle2,
    Clock,
    Heart,
    Lock,
    BookOpen,
    PlayCircle,
    ShieldAlert,
    Stethoscope,
    Milk,
    RefreshCw,
    ArrowLeft,
    Info,
    HeartPulse,
} from "lucide-react";

import { articles } from "@/app/data/articles";
import { educationVideos } from "@/app/data/videos";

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

const STORAGE_KEY = "madar-health-profile";

const statusOptions: {
    id: StatusId;
    title: string;
    description: string;
}[] = [
        {
            id: "pregnant",
            title: "باردار هستم",
            description: "مراقبت‌ها و راهنمای دوران بارداری",
        },
        {
            id: "postpartum",
            title: "تازه ولادت کرده‌ام",
            description: "مراقبت‌های مادر پس از ولادت",
        },
        {
            id: "breastfeeding",
            title: "در حال شیردهی هستم",
            description: "تغذیه و رشد طفل و مراقبت از مادر",
        },
        {
            id: "planning",
            title: "قصد بارداری دارم",
            description: "آمادگی صحی پیش از بارداری",
        },
        {
            id: "other",
            title: "وضعیت دیگر",
            description: "توضیح وضعیت صحی خود",
        },
    ];

const addThreeMonths = (date: Date) => {
    const result = new Date(date);
    result.setMonth(result.getMonth() + 3);
    return result;
};

const formatDate = (value: string | Date) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "نامشخص";

    return date.toLocaleDateString("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
};

const getDaysBetween = (first: Date, second: Date) => {
    return Math.floor(
        (second.getTime() - first.getTime()) / (1000 * 60 * 60 * 24)
    );
};

function calculatePregnancy(lastPeriod: string) {
    const lmp = new Date(`${lastPeriod}T00:00:00`);
    const today = new Date();

    if (Number.isNaN(lmp.getTime())) return null;

    const days = getDaysBetween(lmp, today);

    if (days < 0 || days > 315) return null;

    const weeks = Math.floor(days / 7);
    const remainingDays = days % 7;

    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280);

    return {
        weeks,
        remainingDays,
        dueDate,
        daysPassed: days,
        daysRemaining: getDaysBetween(today, dueDate),
    };
}

function getPregnancyStage(week: number) {
    if (week < 14) return "سه‌ماهه اول";
    if (week < 28) return "سه‌ماهه دوم";
    return "سه‌ماهه سوم";
}

function getBabyAge(birthDate: string) {
    const birth = new Date(`${birthDate}T00:00:00`);
    const today = new Date();

    if (Number.isNaN(birth.getTime())) return null;

    const days = getDaysBetween(birth, today);

    if (days < 0) return null;

    const months = Math.floor(days / 30.4375);
    const remainingDays = days - Math.floor(months * 30.4375);

    return { days, months, remainingDays };
}

function SectionTitle({
    title,
    description,
}: {
    title: string;
    description?: string;
}) {
    return (
        <div className="mb-5">
            <h2 className="text-xl font-bold text-[#302B36]">{title}</h2>
            {description && (
                <p className="mt-2 text-sm leading-7 text-gray-500">
                    {description}
                </p>
            )}
        </div>
    );
}

function InfoCard({
    icon,
    title,
    value,
}: {
    icon: React.ReactNode;
    title: string;
    value: string;
}) {
    return (
        <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2EEF6] text-[#62527A]">
                {icon}
            </div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="mt-2 text-lg font-bold text-[#302B36]">{value}</p>
        </div>
    );
}

function ContentCard({
    title,
    description,
    href,
    image,
}: {
    title: string;
    description: string;
    href: string;
    image?: string;
}) {
    return (
        <Link
            href={href}
            className="group block overflow-hidden rounded-2xl border border-[#EEE9F1] bg-white transition hover:-translate-y-1 hover:shadow-md"
        >
            {image && (
                <div className="h-40 overflow-hidden bg-[#F2EEF6]">
                    <img
                        src={image}
                        alt={title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                </div>
            )}
            <div className="p-4">
                <h3 className="font-bold leading-7 text-[#302B36]">
                    {title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-7 text-gray-500">
                    {description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#62527A]">
                    مطالعه مقاله
                    <ArrowLeft size={16} />
                </span>
            </div>
        </Link>
    );
}

function VideoCard({
    title,
    description,
    youtubeId,
}: {
    title: string;
    description: string;
    youtubeId: string;
}) {
    return (
        <div className="overflow-hidden rounded-2xl border border-[#EEE9F1] bg-white">
            <a
                href={`https://www.youtube.com/watch?v=${youtubeId}`}
                target="_blank"
                rel="noreferrer"
                className="relative block aspect-video overflow-hidden bg-[#F2EEF6]"
            >
                <img
                    src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                    alt={title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#62527A]">
                        <PlayCircle size={34} />
                    </div>
                </div>
            </a>
            <div className="p-4">
                <h3 className="font-bold leading-7 text-[#302B36]">
                    {title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-7 text-gray-500">
                    {description}
                </p>
                <a
                    href={`https://www.youtube.com/watch?v=${youtubeId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#62527A]"
                >
                    مشاهده ویدیو
                    <ArrowLeft size={16} />
                </a>
            </div>
        </div>
    );
}

function AlertBox({
    children,
    type = "info",
}: {
    children: React.ReactNode;
    type?: "info" | "warning";
}) {
    return (
        <div
            className={`flex gap-3 rounded-2xl border p-4 text-sm leading-7 ${type === "warning"
                    ? "border-amber-200 bg-amber-50 text-amber-900"
                    : "border-[#E5DDEC] bg-[#F7F3FA] text-[#62527A]"
                }`}
        >
            {type === "warning" ? (
                <ShieldAlert className="mt-1 shrink-0" size={20} />
            ) : (
                <Info className="mt-1 shrink-0" size={20} />
            )}
            <div>{children}</div>
        </div>
    );
}

export default function PregnancyPage() {
    const [selectedStatuses, setSelectedStatuses] = useState<StatusId[]>([]);
    const [details, setDetails] = useState<HealthProfile["details"]>({});
    const [profile, setProfile] = useState<HealthProfile | null>(null);
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved) {
                const parsed = JSON.parse(saved) as HealthProfile;

                if (
                    Array.isArray(parsed.statuses) &&
                    parsed.details &&
                    parsed.unlockAt
                ) {
                    setProfile(parsed);
                    setSelectedStatuses(parsed.statuses);
                    setDetails(parsed.details);
                }
            }
        } catch {
            localStorage.removeItem(STORAGE_KEY);
        }

        setLoaded(true);
    }, []);

    const isLocked = useMemo(() => {
        if (!profile?.unlockAt) return false;

        return new Date(profile.unlockAt).getTime() > Date.now();
    }, [profile]);

    const remainingLockDays = useMemo(() => {
        if (!isLocked || !profile) return 0;

        return Math.max(
            0,
            Math.ceil(
                (new Date(profile.unlockAt).getTime() - Date.now()) /
                (1000 * 60 * 60 * 24)
            )
        );
    }, [isLocked, profile]);

    const pregnancy = useMemo(() => {
        if (!details.lastPeriod) return null;
        return calculatePregnancy(details.lastPeriod);
    }, [details.lastPeriod]);

    const babyAge = useMemo(() => {
        if (!details.babyBirthDate) return null;
        return getBabyAge(details.babyBirthDate);
    }, [details.babyBirthDate]);

    const updateDetail = (
        key: keyof HealthProfile["details"],
        value: string
    ) => {
        setDetails((previous) => ({
            ...previous,
            [key]: value,
        }));
    };

    const toggleStatus = (id: StatusId) => {
        setError("");

        setSelectedStatuses((previous) => {
            if (previous.includes(id)) {
                return previous.filter((item) => item !== id);
            }

            if (previous.length >= 2) {
                setError("حداکثر دو وضعیت را می‌توانید انتخاب کنید.");
                return previous;
            }

            return [...previous, id];
        });
    };

    const saveProfile = () => {
        setError("");

        if (selectedStatuses.length === 0) {
            setError("لطفاً حداقل یک وضعیت را انتخاب کنید.");
            return;
        }

        if (
            selectedStatuses.includes("pregnant") &&
            !details.lastPeriod
        ) {
            setError("لطفاً تاریخ اولین روز آخرین عادت ماهوار را وارد کنید.");
            return;
        }

        if (
            selectedStatuses.includes("breastfeeding") &&
            !details.babyBirthDate
        ) {
            setError("لطفاً تاریخ تولد طفل را وارد کنید.");
            return;
        }

        if (
            selectedStatuses.includes("postpartum") &&
            !details.birthDate
        ) {
            setError("لطفاً تاریخ ولادت را وارد کنید.");
            return;
        }

        const now = new Date();

        const newProfile: HealthProfile = {
            statuses: selectedStatuses,
            savedAt: now.toISOString(),
            unlockAt: addThreeMonths(now).toISOString(),
            details,
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));

        setProfile(newProfile);
    };

    const changeProfile = () => {
        if (isLocked) return;

        setProfile(null);
        setSelectedStatuses([]);
        setDetails({});
        setError("");
        localStorage.removeItem(STORAGE_KEY);
    };

    const contentCategories = useMemo(() => {
        const categories = new Set<string>();

        if (selectedStatuses.includes("pregnant")) {
            ["prenatal", "nutrition", "danger-signs", "childbirth"].forEach(
                (item) => categories.add(item)
            );
        }

        if (selectedStatuses.includes("breastfeeding")) {
            ["breastfeeding", "child-care", "child-growth", "vaccination"].forEach(
                (item) => categories.add(item)
            );
        }

        if (selectedStatuses.includes("postpartum")) {
            ["postnatal", "mental-health", "breastfeeding", "child-care"].forEach(
                (item) => categories.add(item)
            );
        }

        if (selectedStatuses.includes("planning")) {
            ["family-planning", "nutrition"].forEach((item) =>
                categories.add(item)
            );
        }

        return categories;
    }, [selectedStatuses]);

    const recommendedVideos = useMemo(
        () =>
            educationVideos.filter((video) =>
                contentCategories.has(video.category)
            ),
        [contentCategories]
    );

    const recommendedArticles = useMemo(() => {
        const articleCategories = new Set<string>();

        if (selectedStatuses.includes("pregnant")) {
            ["دوران بارداری", "تغذیه", "ولادت"].forEach((item) =>
                articleCategories.add(item)
            );
        }

        if (selectedStatuses.includes("breastfeeding")) {
            ["شیردهی", "مراقبت از نوزاد", "سلامت کودک", "واکسیناسیون"].forEach(
                (item) => articleCategories.add(item)
            );
        }

        if (selectedStatuses.includes("postpartum")) {
            ["بعد از ولادت", "شیردهی", "مراقبت از نوزاد"].forEach((item) =>
                articleCategories.add(item)
            );
        }

        if (selectedStatuses.includes("planning")) {
            ["تغذیه", "دوران بارداری"].forEach((item) =>
                articleCategories.add(item)
            );
        }

        return articles.filter((article) =>
            articleCategories.has(article.category)
        );
    }, [selectedStatuses]);

    const pregnancyTasks = useMemo(() => {
        if (!pregnancy) return [];

        const week = pregnancy.weeks;

        const tasks = [
            {
                title: "مراجعه منظم به مرکز صحی",
                description:
                    "برای بررسی فشار خون، وضعیت مادر و رشد جنین، برنامه معاینات خود را با کارمند صحی تنظیم کنید.",
                done: false,
            },
            {
                title: "بررسی آزمایش‌های ضروری",
                description:
                    "درباره آزمایش خون، ادرار و سایر بررسی‌های لازم با کارمند صحی مشوره کنید.",
                done: false,
            },
        ];

        if (week < 14) {
            tasks.push({
                title: "مراقبت‌های سه‌ماهه اول",
                description:
                    "برای شروع مراقبت‌های بارداری، بررسی وضعیت عمومی و دریافت مشوره تغذیه مراجعه کنید.",
                done: false,
            });
        } else if (week < 28) {
            tasks.push({
                title: "پیگیری رشد جنین",
                description:
                    "در معاینات منظم، رشد جنین و وضعیت صحت مادر بررسی شود.",
                done: false,
            });
        } else {
            tasks.push({
                title: "آمادگی برای ولادت",
                description:
                    "محل ولادت، وسیله انتقال، فرد همراه و شماره تماس مرکز صحی را مشخص کنید.",
                done: false,
            });
        }

        if (week >= 20) {
            tasks.push({
                title: "توجه به حرکات جنین",
                description:
                    "با الگوی معمول حرکات جنین آشنا باشید و در صورت کاهش محسوس حرکات، فوراً به مرکز صحی مراجعه کنید.",
                done: false,
            });
        }

        if (week >= 32) {
            tasks.push({
                title: "آماده‌سازی وسایل ولادت",
                description:
                    "وسایل ضروری مادر و طفل و اسناد معاینات را آماده نگه دارید.",
                done: false,
            });
        }

        return tasks;
    }, [pregnancy]);

    if (!loaded) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center text-[#62527A]">
                <RefreshCw className="animate-spin" />
                <span className="mr-3">در حال بارگذاری اطلاعات...</span>
            </div>
        );
    }

    const showSetup = !profile;

    return (
        <div dir="rtl" className="mx-auto max-w-7xl space-y-8">
            <div className="rounded-3xl bg-[#62527A] p-6 text-white sm:p-8">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-sm text-white/80">
                            <HeartPulse size={18} />
                            مرکز مراقبت شخصی مادر
                        </div>
                        <h1 className="text-2xl font-bold sm:text-3xl">
                            مراقبت هوشمند مادر و طفل
                        </h1>
                        <p className="mt-3 max-w-2xl text-sm leading-8 text-white/80">
                            اطلاعات صحی خود را ثبت کنید تا آموزش‌ها، مقالات و
                            راهنمایی‌های مرتبط با مرحله زندگی شما نمایش داده شود.
                        </p>
                    </div>
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                        <Heart size={34} />
                    </div>
                </div>
            </div>

            {showSetup ? (
                <div className="space-y-7">
                    <div className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-8">
                        <SectionTitle
                            title="وضعیت فعلی خود را مشخص کنید"
                            description="حداکثر دو وضعیت را انتخاب کنید. برای مثال، ممکن است هم در دوران پس از ولادت باشید و هم در حال شیردهی."
                        />

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {statusOptions.map((status) => {
                                const active = selectedStatuses.includes(
                                    status.id
                                );

                                return (
                                    <button
                                        key={status.id}
                                        type="button"
                                        onClick={() => toggleStatus(status.id)}
                                        className={`rounded-2xl border p-5 text-right transition ${active
                                                ? "border-[#62527A] bg-[#F5F1F8] ring-1 ring-[#62527A]"
                                                : "border-[#EEE9F1] bg-white hover:border-[#AFA0C8]"
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-bold text-[#302B36]">
                                                {status.title}
                                            </span>
                                            {active && (
                                                <CheckCircle2
                                                    className="text-[#62527A]"
                                                    size={21}
                                                />
                                            )}
                                        </div>
                                        <p className="mt-2 text-sm leading-7 text-gray-500">
                                            {status.description}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>

                        {error && (
                            <p className="mt-4 text-sm text-red-600">{error}</p>
                        )}
                    </div>

                    {selectedStatuses.includes("pregnant") && (
                        <div className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-8">
                            <SectionTitle
                                title="اطلاعات دوران بارداری"
                                description="با ثبت تاریخ آخرین عادت ماهوار، سن تقریبی بارداری و تاریخ احتمالی ولادت محاسبه می‌شود."
                            />

                            <div className="grid gap-5 sm:grid-cols-2">
                                <label className="block">
                                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                        اولین روز آخرین عادت ماهوار
                                    </span>
                                    <input
                                        type="date"
                                        value={details.lastPeriod || ""}
                                        onChange={(e) =>
                                            updateDetail(
                                                "lastPeriod",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                    />
                                </label>

                                <label className="block">
                                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                        طول معمول دوره ماهوار (اختیاری)
                                    </span>
                                    <input
                                        type="number"
                                        min="21"
                                        max="35"
                                        placeholder="مثلاً 28 روز"
                                        value={details.cycleLength || ""}
                                        onChange={(e) =>
                                            updateDetail(
                                                "cycleLength",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                    />
                                </label>
                            </div>

                            <AlertBox>
                                این محاسبه بر اساس ۲۸۰ روز از اولین روز آخرین
                                عادت ماهوار است و تخمینی می‌باشد. اگر دوره‌های
                                ماهوار نامنظم باشد یا تاریخ دقیق را نمی‌دانید،
                                برای تعیین سن بارداری با کارمند صحی مشوره کنید.
                            </AlertBox>
                        </div>
                    )}

                    {selectedStatuses.includes("postpartum") && (
                        <div className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-8">
                            <SectionTitle title="اطلاعات پس از ولادت" />
                            <div className="grid gap-5 sm:grid-cols-2">
                                <label>
                                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                        تاریخ ولادت
                                    </span>
                                    <input
                                        type="date"
                                        value={details.birthDate || ""}
                                        onChange={(e) =>
                                            updateDetail(
                                                "birthDate",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                    />
                                </label>

                                <label>
                                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                        نوع ولادت
                                    </span>
                                    <select
                                        value={details.deliveryType || ""}
                                        onChange={(e) =>
                                            updateDetail(
                                                "deliveryType",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                    >
                                        <option value="">انتخاب کنید</option>
                                        <option value="طبیعی">طبیعی</option>
                                        <option value="سزارین">سزارین</option>
                                        <option value="نامشخص">نمی‌خواهم بگویم</option>
                                    </select>
                                </label>
                            </div>
                        </div>
                    )}

                    {selectedStatuses.includes("breastfeeding") && (
                        <div className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-8">
                            <SectionTitle
                                title="اطلاعات طفل و شیردهی"
                                description="این اطلاعات برای نمایش آموزش‌های مرتبط با سن و نیازهای طفل استفاده می‌شود."
                            />

                            <div className="grid gap-5 sm:grid-cols-2">
                                <label>
                                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                        تاریخ تولد طفل
                                    </span>
                                    <input
                                        type="date"
                                        value={details.babyBirthDate || ""}
                                        onChange={(e) =>
                                            updateDetail(
                                                "babyBirthDate",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                    />
                                </label>

                                <label>
                                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                        جنسیت طفل
                                    </span>
                                    <select
                                        value={details.babySex || ""}
                                        onChange={(e) =>
                                            updateDetail(
                                                "babySex",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                    >
                                        <option value="">انتخاب کنید</option>
                                        <option value="دختر">دختر</option>
                                        <option value="پسر">پسر</option>
                                    </select>
                                </label>

                                <label>
                                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                        وزن فعلی طفل (کیلوگرام)
                                    </span>
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        placeholder="مثلاً 6.5"
                                        value={details.babyWeight || ""}
                                        onChange={(e) =>
                                            updateDetail(
                                                "babyWeight",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                    />
                                </label>

                                <label>
                                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                        قد یا طول طفل (سانتی‌متر)
                                    </span>
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.1"
                                        placeholder="مثلاً 62"
                                        value={details.babyHeight || ""}
                                        onChange={(e) =>
                                            updateDetail(
                                                "babyHeight",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                    />
                                </label>

                                <label>
                                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                        وزن طفل هنگام تولد (اختیاری)
                                    </span>
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        placeholder="مثلاً 3.2"
                                        value={details.birthWeight || ""}
                                        onChange={(e) =>
                                            updateDetail(
                                                "birthWeight",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                    />
                                </label>

                                <label>
                                    <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                        روش تغذیه طفل
                                    </span>
                                    <select
                                        value={details.feedingType || ""}
                                        onChange={(e) =>
                                            updateDetail(
                                                "feedingType",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                    >
                                        <option value="">انتخاب کنید</option>
                                        <option value="شیر مادر">فقط شیر مادر</option>
                                        <option value="شیر مادر و غذای کمکی">
                                            شیر مادر و غذای کمکی
                                        </option>
                                        <option value="شیر خشک یا ترکیبی">
                                            شیر خشک یا تغذیه ترکیبی
                                        </option>
                                    </select>
                                </label>
                            </div>

                            <AlertBox>
                                اندازه‌گیری وزن و قد به‌تنهایی برای تشخیص وضعیت
                                رشد کافی نیست. بررسی دقیق باید با نمودارهای
                                استاندارد رشد، سن دقیق، جنسیت و اندازه‌گیری‌های
                                قبلی توسط کارمند صحی انجام شود.
                            </AlertBox>
                        </div>
                    )}

                    {selectedStatuses.includes("planning") && (
                        <div className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-8">
                            <SectionTitle
                                title="آمادگی برای بارداری"
                                description="اگر قصد بارداری دارید، زمان تقریبی برنامه خود را ثبت کنید."
                            />
                            <label className="block max-w-md">
                                <span className="mb-2 block text-sm font-semibold text-[#302B36]">
                                    چه زمانی قصد بارداری دارید؟
                                </span>
                                <select
                                    value={details.planningDate || ""}
                                    onChange={(e) =>
                                        updateDetail(
                                            "planningDate",
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                                >
                                    <option value="">انتخاب کنید</option>
                                    <option value="در چند ماه آینده">
                                        در چند ماه آینده
                                    </option>
                                    <option value="در یک سال آینده">
                                        در یک سال آینده
                                    </option>
                                    <option value="هنوز تصمیم قطعی ندارم">
                                        هنوز تصمیم قطعی ندارم
                                    </option>
                                </select>
                            </label>
                        </div>
                    )}

                    {selectedStatuses.includes("other") && (
                        <div className="rounded-3xl border border-[#EEE9F1] bg-white p-5 sm:p-8">
                            <SectionTitle title="توضیح وضعیت دیگر" />
                            <textarea
                                rows={4}
                                value={details.otherDetails || ""}
                                onChange={(e) =>
                                    updateDetail(
                                        "otherDetails",
                                        e.target.value
                                    )
                                }
                                placeholder="وضعیت خود را اینجا توضیح دهید..."
                                className="w-full rounded-xl border border-[#E7E0EB] bg-[#FBF9F6] px-4 py-3 outline-none focus:border-[#62527A]"
                            />
                        </div>
                    )}

                    <div className="flex flex-col items-start gap-3">
                        <button
                            onClick={saveProfile}
                            className="rounded-xl bg-[#62527A] px-8 py-3.5 font-semibold text-white transition hover:bg-[#514263]"
                        >
                            ذخیره اطلاعات و نمایش برنامه مراقبت
                        </button>
                        {error && (
                            <p className="text-sm text-red-600">{error}</p>
                        )}
                    </div>
                </div>
            ) : (
                <div className="space-y-8">
                    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#EEE9F1] bg-white p-5 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="font-bold text-[#302B36]">
                                وضعیت ثبت‌شده شما
                            </h2>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {profile?.statuses.map((id) => (
                                    <span
                                        key={id}
                                        className="rounded-full bg-[#F2EEF6] px-4 py-2 text-sm font-medium text-[#62527A]"
                                    >
                                        {
                                            statusOptions.find(
                                                (item) => item.id === id
                                            )?.title
                                        }
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Lock size={17} />
                            {isLocked
                                ? `${remainingLockDays} روز تا امکان تغییر وضعیت`
                                : "امکان به‌روزرسانی وضعیت"}
                        </div>
                    </div>

                    {pregnancy && profile?.statuses.includes("pregnant") && (
                        <section className="space-y-5">
                            <SectionTitle
                                title="وضعیت فعلی بارداری"
                                description="محاسبات زیر بر اساس تاریخ آخرین عادت ماهوار شما انجام شده‌اند."
                            />

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                <InfoCard
                                    icon={<Baby size={21} />}
                                    title="سن تقریبی بارداری"
                                    value={`${pregnancy.weeks} هفته و ${pregnancy.remainingDays} روز`}
                                />
                                <InfoCard
                                    icon={<CalendarDays size={21} />}
                                    title="مرحله بارداری"
                                    value={getPregnancyStage(pregnancy.weeks)}
                                />
                                <InfoCard
                                    icon={<Clock size={21} />}
                                    title="روزهای باقی‌مانده تا تاریخ احتمالی ولادت"
                                    value={
                                        pregnancy.daysRemaining >= 0
                                            ? `${pregnancy.daysRemaining} روز`
                                            : "تاریخ احتمالی گذشته است"
                                    }
                                />
                                <InfoCard
                                    icon={<HeartPulse size={21} />}
                                    title="تاریخ احتمالی ولادت"
                                    value={formatDate(pregnancy.dueDate)}
                                />
                            </div>

                            <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5 sm:p-6">
                                <SectionTitle
                                    title="برنامه مراقبت در مرحله فعلی"
                                    description="این موارد راهنمای عمومی هستند؛ زمان دقیق معاینات را با مرکز صحی خود تنظیم کنید."
                                />
                                <div className="space-y-4">
                                    {pregnancyTasks.map((task, index) => (
                                        <div
                                            key={index}
                                            className="flex gap-3 rounded-xl bg-[#FBF9F6] p-4"
                                        >
                                            <CheckCircle2
                                                className="mt-1 shrink-0 text-[#9EB7A5]"
                                                size={21}
                                            />
                                            <div>
                                                <h3 className="font-bold text-[#302B36]">
                                                    {task.title}
                                                </h3>
                                                <p className="mt-1 text-sm leading-7 text-gray-500">
                                                    {task.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <AlertBox type="warning">
                                در صورت خون‌ریزی، سردرد شدید، تاری دید، تشنج،
                                درد شدید شکم، دشواری تنفس یا کاهش محسوس حرکات
                                جنین، منتظر برنامه بعدی نمانید و فوراً کمک صحی
                                دریافت کنید.
                            </AlertBox>
                        </section>
                    )}

                    {profile?.statuses.includes("breastfeeding") && (
                        <section className="space-y-5">
                            <SectionTitle
                                title="وضعیت طفل و شیردهی"
                                description="اطلاعات ثبت‌شده طفل و راهنمای مراقبت متناسب با سن او."
                            />

                            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                <InfoCard
                                    icon={<Baby size={21} />}
                                    title="سن طفل"
                                    value={
                                        babyAge
                                            ? `${babyAge.months} ماه و ${babyAge.remainingDays} روز`
                                            : "ثبت نشده"
                                    }
                                />
                                <InfoCard
                                    icon={<Activity size={21} />}
                                    title="وزن فعلی"
                                    value={
                                        details.babyWeight
                                            ? `${details.babyWeight} کیلوگرام`
                                            : "ثبت نشده"
                                    }
                                />
                                <InfoCard
                                    icon={<Heart size={21} />}
                                    title="قد یا طول طفل"
                                    value={
                                        details.babyHeight
                                            ? `${details.babyHeight} سانتی‌متر`
                                            : "ثبت نشده"
                                    }
                                />
                            </div>

                            <AlertBox>
                                {details.babySex
                                    ? `جنسیت ثبت‌شده: ${details.babySex}. `
                                    : ""}
                                {details.feedingType
                                    ? `روش تغذیه: ${details.feedingType}. `
                                    : ""}
                                برای بررسی رشد، وزن و قد باید در نمودارهای
                                معتبر رشد مطابق سن و جنسیت بررسی شوند. این صفحه
                                فعلاً تشخیص طبیعی یا غیرطبیعی بودن رشد را انجام
                                نمی‌دهد. اگر وزن‌گیری طفل نگران‌کننده است،
                                طفل شیر نمی‌خورد یا بی‌حال است، به کارمند صحی
                                مراجعه کنید.
                            </AlertBox>
                        </section>
                    )}

                    {profile?.statuses.includes("planning") && (
                        <section className="space-y-5">
                            <SectionTitle
                                title="آمادگی پیش از بارداری"
                                description="پیش از بارداری، مراقبت از صحت خود را آغاز کنید."
                            />
                            <div className="grid gap-4 sm:grid-cols-2">
                                {[
                                    "برای بررسی عمومی صحت و مشوره پیش از بارداری به کارمند صحی مراجعه کنید.",
                                    "درباره فولیک‌اسید و مقدار مناسب آن با کارمند صحی مشوره کنید.",
                                    "وضعیت واکسین‌ها و بیماری‌های قبلی خود را بررسی کنید.",
                                    "در مورد داروها و مکمل‌هایی که مصرف می‌کنید مشوره صحی بگیرید.",
                                    "تغذیه متوازن، خواب کافی و فعالیت بدنی مناسب را در برنامه روزانه خود قرار دهید.",
                                    "درباره زمان‌بندی عادت ماهوار و باروری آگاهی حاصل کنید.",
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex gap-3 rounded-2xl border border-[#EEE9F1] bg-white p-5"
                                    >
                                        <CheckCircle2
                                            className="mt-1 shrink-0 text-[#9EB7A5]"
                                            size={20}
                                        />
                                        <p className="text-sm leading-7 text-gray-600">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {profile?.statuses.includes("postpartum") && (
                        <section className="space-y-5">
                            <SectionTitle
                                title="مراقبت پس از ولادت"
                                description="سلامت مادر پس از ولادت نیز به توجه و مراقبت منظم نیاز دارد."
                            />
                            <div className="grid gap-4 sm:grid-cols-2">
                                <InfoCard
                                    icon={<CalendarDays size={21} />}
                                    title="تاریخ ولادت ثبت‌شده"
                                    value={
                                        details.birthDate
                                            ? formatDate(details.birthDate)
                                            : "ثبت نشده"
                                    }
                                />
                                <InfoCard
                                    icon={<HeartPulse size={21} />}
                                    title="نوع ولادت"
                                    value={details.deliveryType || "ثبت نشده"}
                                />
                            </div>
                            <AlertBox type="warning">
                                خون‌ریزی شدید، تب، سردرد شدید، تاری دید،
                                دشواری تنفس، درد شدید یا افکار آسیب‌رساندن به
                                خود نیازمند دریافت کمک فوری صحی هستند.
                            </AlertBox>
                        </section>
                    )}

                    {profile?.statuses.includes("other") &&
                        details.otherDetails && (
                            <section className="rounded-2xl border border-[#EEE9F1] bg-white p-5">
                                <SectionTitle title="توضیحات وضعیت شما" />
                                <p className="leading-8 text-gray-600">
                                    {details.otherDetails}
                                </p>
                            </section>
                        )}

                    <section className="space-y-5">
                        <SectionTitle
                            title="ویدیوهای آموزشی مناسب شما"
                            description="ویدیوهای آموزشی از کتابخانه آموزشی مادر انتخاب شده‌اند."
                        />

                        {recommendedVideos.length > 0 ? (
                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {recommendedVideos.map((video) => (
                                    <VideoCard
                                        key={video.id}
                                        title={video.title}
                                        description={video.description}
                                        youtubeId={video.youtubeId}
                                    />
                                ))}
                            </div>
                        ) : (
                            <AlertBox>
                                در حال حاضر ویدیوی مرتبط با این وضعیت در کتابخانه
                                موجود نیست.
                            </AlertBox>
                        )}
                    </section>

                    <section className="space-y-5">
                        <SectionTitle
                            title="مقالات پیشنهادی برای شما"
                            description="مقالات مرتبط با وضعیت صحی انتخاب‌شده."
                        />

                        {recommendedArticles.length > 0 ? (
                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {recommendedArticles.map((article) => (
                                    <ContentCard
                                        key={article.id}
                                        title={article.title}
                                        description={article.excerpt}
                                        image={article.image}
                                        href={`/articles/${article.slug}`}
                                    />
                                ))}
                            </div>
                        ) : (
                            <AlertBox>
                                مقاله مرتبطی برای این وضعیت پیدا نشد.
                            </AlertBox>
                        )}
                    </section>

                    <div className="rounded-2xl border border-[#EEE9F1] bg-white p-5 sm:p-6">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h3 className="font-bold text-[#302B36]">
                                    تغییر اطلاعات صحی
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-gray-500">
                                    {isLocked
                                        ? `اطلاعات شما ذخیره شده است. تا ${remainingLockDays} روز دیگر امکان تغییر وضعیت وجود ندارد.`
                                        : "می‌توانید وضعیت و اطلاعات صحی خود را دوباره تنظیم کنید."}
                                </p>
                            </div>

                            <button
                                onClick={changeProfile}
                                disabled={isLocked}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2EEF6] px-5 py-3 text-sm font-semibold text-[#62527A] transition hover:bg-[#E9E1F0] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <RefreshCw size={17} />
                                تغییر اطلاعات
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="rounded-2xl bg-[#F2EEF6] p-5">
                <div className="flex gap-3">
                    <Stethoscope
                        className="mt-1 shrink-0 text-[#62527A]"
                        size={22}
                    />
                    <div>
                        <h3 className="font-bold text-[#302B36]">
                            یادآوری مهم صحی
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-gray-600">
                            معلومات این صفحه برای آگاهی و آموزش تهیه شده است
                            و جایگزین معاینه، تشخیص یا مشوره داکتر نیست. در
                            صورت بروز علایم خطر، مراجعه به مرکز صحی را به تأخیر
                            نیندازید.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
