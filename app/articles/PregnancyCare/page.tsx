
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    HeartPulse,
    ArrowLeft,
    Baby,
    CalendarDays,
    Stethoscope,
    ClipboardCheck,
    Syringe,
    Apple,
    Activity,
    Brain,
    ShieldCheck,
    CheckCircle2,
    AlertTriangle,
    Info,
    Droplets,
    Moon,
    Heart,
    BookOpen,
    Play,
    X,
    Clock,
    ChevronDown,
    Video,
    Utensils,
    Footprints,
    Thermometer,
    Hospital,
    CalendarCheck,
} from "lucide-react";

const trimesterData = [
    {
        title: "سه‌ماهه اول",
        weeks: "هفته ۱ تا ۱۳",
        subtitle: "شروع رشد و شکل‌گیری جنین",
        color: "bg-[#AFA0C8]/15",
        iconColor: "text-[#62527A]",
        tasks: [
            "به‌محض آگاهی از بارداری، برای نخستین معاینه صحی مراجعه کنید.",
            "سن بارداری و تاریخ احتمالی زایمان را با کمک متخصص تعیین کنید.",
            "آزمایش‌های اولیه خون و ادرار را طبق توصیه داکتر انجام دهید.",
            "فشار خون و وضعیت عمومی سلامت خود را بررسی کنید.",
            "فولیک اسید و مکمل‌های تجویزشده را منظم مصرف کنید.",
            "درباره داروهای مصرفی و بیماری‌های قبلی با داکتر صحبت کنید.",
            "از دخانیات، الکل و مواد مخدر دوری کنید.",
        ],
    },
    {
        title: "سه‌ماهه دوم",
        weeks: "هفته ۱۴ تا ۲۷",
        subtitle: "رشد بیشتر جنین و تغییرات بدن مادر",
        color: "bg-[#9EB7A5]/20",
        iconColor: "text-[#587B64]",
        tasks: [
            "معاینات منظم دوران بارداری را ادامه دهید.",
            "برای بررسی رشد و ساختار جنین، سونوگرافی توصیه‌شده را انجام دهید.",
            "حرکات جنین را با گذشت زمان بشناسید.",
            "در زمان مناسب، آزمایش کم‌خونی و قند خون را انجام دهید.",
            "درباره واکسین Td و وضعیت واکسیناسیون خود مشوره بگیرید.",
            "غذای متنوع و سالم مصرف کنید.",
            "فعالیت بدنی سبک و مناسب وضعیت خود داشته باشید.",
        ],
    },
    {
        title: "سه‌ماهه سوم",
        weeks: "هفته ۲۸ تا زمان زایمان",
        subtitle: "آمادگی برای تولد نوزاد",
        color: "bg-[#AFA0C8]/15",
        iconColor: "text-[#62527A]",
        tasks: [
            "معاینات صحی را مطابق برنامه ادامه دهید.",
            "رشد جنین، وضعیت قرارگیری او و فشار خون را بررسی کنید.",
            "به الگوی حرکات جنین توجه داشته باشید.",
            "علایم شروع زایمان و علایم خطر را بشناسید.",
            "محل زایمان و وسیله رفت‌وآمد را از قبل مشخص کنید.",
            "وسایل ضروری مادر و نوزاد را آماده کنید.",
            "برنامه اضطراری برای دسترسی به مرکز صحی داشته باشید.",
        ],
    },
];

const antenatalVisits = [
    {
        week: "تا هفته ۱۲",
        title: "نخستین تماس صحی",
        description:
            "تأیید بارداری، سابقه صحی، فشار خون، وزن، آزمایش‌های اولیه و تعیین سن بارداری.",
    },
    {
        week: "هفته ۲۰",
        title: "بررسی رشد جنین",
        description:
            "بررسی وضعیت مادر و جنین و انجام سونوگرافی مناسب در صورت دسترسی.",
    },
    {
        week: "هفته ۲۶",
        title: "پیگیری سلامت مادر",
        description:
            "بررسی فشار خون، رشد جنین، تغذیه و آزمایش‌های لازم طبق نظر متخصص.",
    },
    {
        week: "هفته ۳۰",
        title: "مراقبت سه‌ماهه سوم",
        description:
            "بررسی وضعیت مادر، رشد جنین، کم‌خونی و برنامه مراقبت‌های بعدی.",
    },
    {
        week: "هفته ۳۴",
        title: "آمادگی برای زایمان",
        description:
            "بررسی وضعیت جنین، علایم خطر و برنامه‌ریزی برای محل زایمان.",
    },
    {
        week: "هفته ۳۶",
        title: "بررسی وضعیت جنین",
        description:
            "ارزیابی وضعیت قرارگیری جنین و مرور برنامه زایمان.",
    },
    {
        week: "هفته ۳۸",
        title: "پیگیری نزدیک به زایمان",
        description:
            "بررسی فشار خون، حرکات جنین و نشانه‌های شروع زایمان.",
    },
    {
        week: "هفته ۴۰",
        title: "مراقبت زمان زایمان",
        description:
            "بررسی وضعیت مادر و جنین و تصمیم‌گیری درباره ادامه مراقبت یا زایمان.",
    },
];

const vaccines = [
    {
        name: "Td / TT",
        title: "واکسین کزاز و دیفتری",
        description:
            "برای محافظت مادر و نوزاد در برابر کزاز، وضعیت واکسیناسیون قبلی باید بررسی شود. اگر دوزهای قبلی کامل نباشد، کارمند صحی دوزهای لازم را مطابق برنامه ملی تنظیم می‌کند.",
        note:
            "در برنامه گزارش‌شده افغانستان، واکسین Td برای زنان در سن باروری و زنان باردار بر اساس سابقه واکسیناسیون برنامه‌ریزی می‌شود. کارت واکسین خود را همراه داشته باشید.",
        icon: ShieldCheck,
    },
    {
        name: "Influenza",
        title: "واکسین آنفلوانزا",
        description:
            "واکسین غیرفعال آنفلوانزا می‌تواند برای محافظت در برابر بیماری شدید آنفلوانزا در دوران بارداری توصیه شود.",
        note:
            "درباره نوع واکسین و زمان دریافت آن با مرکز صحی مشوره کنید. واکسین زنده و اسپری بینی آنفلوانزا با نوع تزریقی غیرفعال یکسان نیست.",
        icon: HeartPulse,
    },
    {
        name: "COVID-19",
        title: "واکسین کووید-۱۹",
        description:
            "بارداری می‌تواند خطر ابتلا به بیماری شدید کووید-۱۹ را افزایش دهد. درباره دریافت یا یادآوری دوز واکسین بر اساس توصیه‌های جاری کشور و وضعیت صحی خود مشوره کنید.",
        note:
            "زمان و نوع واکسین باید بر اساس راهنمایی صحی محل زندگی و شرایط مادر تعیین شود.",
        icon: Syringe,
    },
];

const nutritionItems = [
    {
        icon: Apple,
        title: "میوه و سبزیجات",
        description:
            "برای دریافت ویتامین‌ها، مواد معدنی و فیبر از میوه و سبزیجات متنوع استفاده کنید.",
    },
    {
        icon: Utensils,
        title: "پروتئین سالم",
        description:
            "تخم‌مرغ کاملاً پخته، گوشت کاملاً پخته، ماهی مناسب و حبوبات مصرف کنید.",
    },
    {
        icon: Droplets,
        title: "آب کافی",
        description:
            "در طول روز آب کافی بنوشید و از کم‌آبی بدن جلوگیری کنید.",
    },
    {
        icon: ShieldCheck,
        title: "غذاهای آهن‌دار",
        description:
            "عدس، لوبیا، گوشت و سبزیجات برگ‌سبز به تأمین آهن کمک می‌کنند.",
    },
];

const dailyCare = [
    {
        icon: Moon,
        title: "خواب و استراحت",
        description:
            "خواب کافی داشته باشید و در صورت خستگی، زمان مناسبی برای استراحت در نظر بگیرید.",
    },
    {
        icon: Footprints,
        title: "تحرک مناسب",
        description:
            "در صورت نداشتن منع صحی، پیاده‌روی و فعالیت سبک را در برنامه روزانه قرار دهید.",
    },
    {
        icon: Brain,
        title: "سلامت روان",
        description:
            "به احساسات خود توجه کنید و در صورت نگرانی یا اضطراب شدید از حمایت و مشوره کمک بگیرید.",
    },
    {
        icon: Droplets,
        title: "بهداشت فردی",
        description:
            "به بهداشت بدن، شستن دست‌ها و مصرف غذای سالم و پاک توجه کنید.",
    },
];

const warningSigns = [
    "خون‌ریزی از واژن در دوران بارداری",
    "خروج مایع از واژن یا احتمال پاره‌شدن کیسه آب",
    "سردرد شدید یا تاری دید",
    "تورم ناگهانی صورت یا دست‌ها",
    "درد شدید و مداوم شکم",
    "تب یا مشکل تنفسی",
    "تشنج یا بی‌هوشی",
    "کاهش واضح یا توقف حرکات جنین پس از زمانی که حرکات او را به‌طور منظم احساس می‌کنید",
];

const videos = [
    {
        id: "6lvhAPOcoMk",
        title: "بارداری سالم و زایمان ایمن",
        description:
            "ویدیوی آموزشی سازمان جهانی صحت درباره سلامت مادر، مراقبت دوران بارداری و نشانه‌های هشدار.",
        category: "سلامت مادر",
        duration: "آموزشی",
        source: "World Health Organization",
    },
    {
        id: "wL3_5JiT6jg",
        title: "مراقبت‌های دوران بارداری",
        description:
            "آشنایی با معاینات، آزمایش‌ها، سونوگرافی و پیگیری‌های صحی در دوران بارداری.",
        category: "معاینات بارداری",
        duration: "آموزشی",
        source: "Dr Mohammed Elmisiry",
    },
];

export default function PregnancyCare() {
    const [selectedVideo, setSelectedVideo] = useState<
        (typeof videos)[number] | null
    >(null);

    const [expandedTrimester, setExpandedTrimester] = useState<number | null>(0);

    return (
        <main className="min-h-screen bg-[#FBF9F6] text-[#302B36]">

            {/* HERO */}
            <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-8 sm:pb-24">
                <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#AFA0C8]/15 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">

                    <div className="mb-12 flex flex-wrap items-center gap-2 text-xs text-[#817A87]">
                        <Link href="/" className="hover:text-[#62527A]">
                            خانه
                        </Link>
                        <span>/</span>
                        <Link href="/articles" className="hover:text-[#62527A]">
                            کتابخانه صحی
                        </Link>
                        <span>/</span>
                        <span className="font-semibold text-[#62527A]">
                            دوران بارداری
                        </span>
                    </div>

                    <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

                        <div className="max-w-2xl">
                            <div className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#62527A]">
                                <span className="h-2 w-2 rounded-full bg-[#9EB7A5]" />
                                راهنمای جامع مراقبت بارداری
                            </div>

                            <h1 className="text-4xl font-bold leading-[1.7] tracking-tight sm:text-5xl lg:text-[58px]">
                                در مسیر بارداری،
                                <span className="block text-[#62527A]">
                                    آگاه و مراقب باش
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-sm leading-9 text-[#716B78] sm:text-base">
                                دوران بارداری مرحله‌ای مهم از زندگی مادر و جنین است.
                                با انجام معاینات منظم، تغذیه مناسب، دریافت واکسین‌های
                                ضروری و شناخت علایم هشدار، می‌توانید آگاهانه‌تر از
                                سلامت خود و فرزندتان مراقبت کنید.
                            </p>

                            <a
                                href="#pregnancy-care"
                                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#62527A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#514264]"
                            >
                                شروع مطالعه
                                <ArrowLeft size={17} />
                            </a>
                        </div>

                        <div className="mx-auto flex w-full max-w-sm items-center justify-center">
                            <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-[#AFA0C8]/30 bg-[#AFA0C8]/10 sm:h-80 sm:w-80">
                                <div className="absolute inset-5 rounded-full border border-[#9EB7A5]/50" />
                                <div className="absolute inset-12 rounded-full border border-dashed border-[#62527A]/30" />

                                <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white shadow-lg shadow-[#62527A]/10">
                                    <Baby size={42} className="text-[#62527A]" />
                                    <span className="mt-3 text-sm font-bold">
                                        سلامت مادر و جنین
                                    </span>
                                </div>

                                <div className="absolute right-7 top-12 h-4 w-4 rounded-full bg-[#9EB7A5] ring-4 ring-white" />
                                <div className="absolute bottom-12 left-8 h-4 w-4 rounded-full bg-[#AFA0C8] ring-4 ring-white" />
                                <div className="absolute bottom-5 right-20 h-3 w-3 rounded-full bg-[#62527A]" />
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* INTRO */}
            <section id="pregnancy-care" className="px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-5xl rounded-[2rem] border border-[#AFA0C8]/20 bg-white p-6 shadow-sm sm:p-10">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                            <BookOpen size={23} />
                        </div>
                        <h2 className="text-2xl font-bold">
                            چرا مراقبت دوران بارداری مهم است؟
                        </h2>
                    </div>

                    <p className="text-sm leading-9 text-[#716B78] sm:text-base">
                        مراقبت دوران بارداری یا مراقبت پیش از زایمان، مجموعه‌ای
                        از معاینات، آزمایش‌ها، آموزش‌ها و حمایت‌های صحی است که
                        برای بررسی سلامت مادر و رشد جنین انجام می‌شود. این مراقبت‌ها
                        کمک می‌کنند مشکلات احتمالی زودتر شناسایی شوند و مادر
                        راهنمایی لازم را دریافت کند.
                    </p>

                    <p className="mt-4 text-sm leading-9 text-[#716B78] sm:text-base">
                        حتی اگر احساس می‌کنید بارداری شما بدون مشکل پیش می‌رود،
                        مراجعه منظم به مرکز صحی اهمیت دارد. بسیاری از مشکلات
                        دوران بارداری در ابتدا علامت واضحی ندارند.
                    </p>

                </div>
            </section>

            {/* TRIMESTERS */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 max-w-2xl">
                        <span className="text-sm font-semibold text-[#62527A]">
                            راهنمای سه‌ماهه‌ها
                        </span>

                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            در هر مرحله از بارداری چه کارهایی انجام دهیم؟
                        </h2>

                        <p className="mt-4 text-sm leading-8 text-[#817A87]">
                            بارداری به سه مرحله تقسیم می‌شود. مراقبت‌های هر مرحله
                            با توجه به رشد جنین و وضعیت مادر متفاوت است.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {trimesterData.map((trimester, index) => (
                            <div
                                key={trimester.title}
                                className="overflow-hidden rounded-2xl border border-[#AFA0C8]/20 bg-white"
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setExpandedTrimester(
                                            expandedTrimester === index ? null : index
                                        )
                                    }
                                    className="flex w-full items-center justify-between gap-4 p-5 text-right sm:p-7"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${trimester.color} ${trimester.iconColor}`}>
                                            <CalendarDays size={22} />
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-[#302B36]">
                                                {trimester.title}
                                            </h3>
                                            <p className="mt-1 text-xs text-[#817A87]">
                                                {trimester.weeks} · {trimester.subtitle}
                                            </p>
                                        </div>
                                    </div>

                                    <ChevronDown
                                        size={21}
                                        className={`shrink-0 text-[#62527A] transition-transform ${expandedTrimester === index ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {expandedTrimester === index && (
                                    <div className="border-t border-[#AFA0C8]/15 px-5 py-6 sm:px-7">
                                        <ul className="space-y-4">
                                            {trimester.tasks.map((task, taskIndex) => (
                                                <li
                                                    key={taskIndex}
                                                    className="flex items-start gap-3"
                                                >
                                                    <CheckCircle2
                                                        size={19}
                                                        className="mt-1 shrink-0 text-[#9EB7A5]"
                                                    />
                                                    <span className="text-sm leading-8 text-[#716B78]">
                                                        {task}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ANTENATAL VISITS */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 max-w-2xl">
                        <span className="text-sm font-semibold text-[#62527A]">
                            برنامه معاینات
                        </span>

                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            تقویم مراقبت‌های صحی دوران بارداری
                        </h2>

                        <p className="mt-4 text-sm leading-8 text-[#817A87]">
                            سازمان جهانی صحت حداقل هشت تماس با کارمند صحی را در
                            دوران بارداری توصیه می‌کند. زمان‌بندی زیر یک راهنمای
                            عمومی است و ممکن است بر اساس وضعیت مادر و برنامه مرکز
                            صحی تغییر کند.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {antenatalVisits.map((visit, index) => (
                            <div
                                key={visit.week}
                                className="relative rounded-2xl border border-[#AFA0C8]/20 bg-white p-5"
                            >
                                <div className="mb-5 flex items-center justify-between">
                                    <span className="rounded-lg bg-[#62527A]/10 px-3 py-2 text-xs font-bold text-[#62527A]">
                                        {visit.week}
                                    </span>

                                    <span className="text-xs text-[#AFA0C8]">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>

                                <h3 className="font-bold text-[#302B36]">
                                    {visit.title}
                                </h3>

                                <p className="mt-3 text-sm leading-8 text-[#817A87]">
                                    {visit.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#9EB7A5]/15 p-5">
                        <Info className="mt-1 shrink-0 text-[#587B64]" size={21} />
                        <p className="text-sm leading-8 text-[#53685A]">
                            اگر بارداری پرخطر دارید یا داکتر مراجعه‌های بیشتر
                            توصیه کرده است، برنامه شخصی خود را دنبال کنید.
                            در صورت بروز علایم هشدار، تا نوبت بعدی معاینه منتظر نمانید.
                        </p>
                    </div>

                </div>
            </section>

            {/* MEDICAL TESTS */}
            <section className="px-4 py-12 sm:px-8">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">

                    <div>
                        <span className="text-sm font-semibold text-[#62527A]">
                            آزمایش‌ها و بررسی‌ها
                        </span>

                        <h2 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl">
                            کدام معاینات و آزمایش‌ها در بارداری اهمیت دارند؟
                        </h2>

                        <p className="mt-5 text-sm leading-9 text-[#817A87]">
                            نوع و زمان آزمایش‌ها به سابقه صحی مادر، امکانات مرکز
                            صحی و نظر متخصص بستگی دارد. در معاینات دوران بارداری
                            معمولاً موارد زیر بررسی می‌شوند:
                        </p>
                    </div>

                    <div className="rounded-[2rem] border border-[#AFA0C8]/20 bg-white p-6 sm:p-8">
                        <ul className="space-y-5">
                            {[
                                "آزمایش خون برای بررسی کم‌خونی و گروه خونی",
                                "بررسی فشار خون در معاینات دوران بارداری",
                                "آزمایش ادرار برای بررسی مشکلات احتمالی",
                                "بررسی عفونت‌هایی مانند HIV، سیفلیس و هپاتیت B طبق دستورالعمل",
                                "بررسی قند خون در زمان مناسب، معمولاً در هفته‌های ۲۴ تا ۲۸",
                                "سونوگرافی برای بررسی سن، رشد و وضعیت جنین",
                                "بررسی رشد رحم و وضعیت جنین در معاینات",
                            ].map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={20}
                                        className="mt-1 shrink-0 text-[#9EB7A5]"
                                    />
                                    <span className="text-sm leading-8 text-[#716B78]">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </section>

            {/* VACCINES */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 max-w-2xl">
                        <span className="text-sm font-semibold text-[#62527A]">
                            واکسیناسیون
                        </span>

                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            واکسین‌های مهم در دوران بارداری
                        </h2>

                        <p className="mt-4 text-sm leading-8 text-[#817A87]">
                            بعضی واکسین‌ها در دوران بارداری برای محافظت مادر و نوزاد
                            اهمیت دارند. انتخاب واکسین باید با توجه به سابقه واکسیناسیون،
                            وضعیت صحی و دستورالعمل‌های ملی انجام شود.
                        </p>
                    </div>

                    <div className="grid gap-5 lg:grid-cols-3">
                        {vaccines.map((vaccine) => {
                            const Icon = vaccine.icon;

                            return (
                                <div
                                    key={vaccine.name}
                                    className="rounded-2xl border border-[#AFA0C8]/20 bg-white p-6"
                                >
                                    <div className="mb-5 flex items-center justify-between">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                                            <Icon size={24} />
                                        </div>

                                        <span className="rounded-lg bg-[#9EB7A5]/15 px-3 py-2 text-xs font-bold text-[#587B64]">
                                            {vaccine.name}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-bold">
                                        {vaccine.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-8 text-[#817A87]">
                                        {vaccine.description}
                                    </p>

                                    <div className="mt-5 rounded-xl bg-[#FBF9F6] p-4">
                                        <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[#62527A]">
                                            <Info size={16} />
                                            نکته مهم
                                        </div>
                                        <p className="text-xs leading-7 text-[#817A87]">
                                            {vaccine.note}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
                        <div className="flex items-start gap-3">
                            <AlertTriangle
                                size={22}
                                className="mt-1 shrink-0 text-amber-600"
                            />
                            <div>
                                <h3 className="font-bold text-[#302B36]">
                                    کدام واکسین‌ها معمولاً در دوران بارداری داده نمی‌شوند؟
                                </h3>
                                <p className="mt-3 text-sm leading-8 text-[#716B78]">
                                    واکسین‌های زنده مانند سرخک، سرخجه و اوریون (MMR)
                                    و واکسین آبله‌مرغان معمولاً در دوران بارداری منع دارند.
                                    اگر به این واکسین‌ها نیاز باشد، زمان مناسب آن معمولاً
                                    پس از بارداری تعیین می‌شود. پیش از دریافت هر واکسین،
                                    حتماً با متخصص صحی مشوره کنید.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 rounded-2xl bg-[#62527A]/5 p-5">
                        <p className="text-sm leading-8 text-[#716B78]">
                            <strong className="text-[#62527A]">
                                توجه ویژه برای مادران افغانستان:
                            </strong>
                            کارت واکسین قبلی خود را به مرکز صحی ببرید. تعداد دوزهای
                            واکسین Td و فاصله آن‌ها بر اساس دوزهای قبلی و برنامه ملی
                            تعیین می‌شود؛ همه مادران به تعداد یکسان دوز در هر بارداری
                            نیاز ندارند.
                        </p>
                    </div>

                </div>
            </section>

            {/* NUTRITION */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto mb-10 max-w-2xl text-center">
                        <span className="text-sm font-semibold text-[#62527A]">
                            تغذیه دوران بارداری
                        </span>

                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            برای سلامت خود و جنین چه بخوریم؟
                        </h2>

                        <p className="mt-4 text-sm leading-8 text-[#817A87]">
                            تغذیه متنوع و متعادل به تأمین انرژی و مواد مغذی مورد نیاز
                            بدن مادر کمک می‌کند.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {nutritionItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-[#AFA0C8]/20 bg-white p-6 text-center"
                                >
                                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#9EB7A5]/20 text-[#62527A]">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-4 font-bold">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#817A87]">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-7 rounded-2xl border border-[#AFA0C8]/20 bg-white p-6 sm:p-8">
                        <div className="flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                                <PillIcon />
                            </div>

                            <div>
                                <h3 className="font-bold">
                                    مکمل‌ها و ویتامین‌های دوران بارداری
                                </h3>

                                <p className="mt-3 text-sm leading-8 text-[#817A87]">
                                    آهن و فولیک اسید از مکمل‌های مهم دوران بارداری هستند.
                                    سازمان جهانی صحت برای زنان باردار مصرف روزانه ۳۰ تا
                                    ۶۰ میلی‌گرام آهن عنصری و ۴۰۰ میکروگرام فولیک اسید را
                                    توصیه می‌کند. مقدار مناسب برای هر مادر باید با توجه
                                    به وضعیت صحی و دستور متخصص تعیین شود.
                                </p>

                                <p className="mt-3 text-sm leading-8 text-[#817A87]">
                                    مکمل‌های کلسیم یا سایر مواد مغذی ممکن است در شرایط
                                    مشخص توصیه شوند. از مصرف خودسرانه ویتامین‌ها،
                                    داروها و دوزهای بلند مکمل‌ها خودداری کنید.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* DAILY CARE */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 max-w-2xl">
                        <span className="text-sm font-semibold text-[#62527A]">
                            سبک زندگی سالم
                        </span>

                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            مراقبت‌های روزانه مادر
                        </h2>

                        <p className="mt-4 text-sm leading-8 text-[#817A87]">
                            مراقبت از خود تنها به معاینه و دارو محدود نمی‌شود.
                            عادت‌های روزانه سالم نیز در دوران بارداری اهمیت دارند.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {dailyCare.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-[#AFA0C8]/20 bg-white p-6"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-5 font-bold">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-8 text-[#817A87]">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* DANGER SIGNS */}
            <section className="px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-5xl rounded-[2rem] border border-red-100 bg-red-50/60 p-6 sm:p-10">

                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-red-500">
                            <AlertTriangle size={25} />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-[#302B36]">
                                علایم خطر در دوران بارداری
                            </h2>
                            <p className="mt-1 text-xs text-red-700">
                                این علایم را جدی بگیرید.
                            </p>
                        </div>
                    </div>

                    <p className="mt-6 text-sm leading-8 text-[#716B78]">
                        در صورت مشاهده هر یک از موارد زیر، فوراً به مرکز صحی
                        یا خدمات عاجل مراجعه کنید. برای دریافت کمک منتظر نوبت
                        معاینه بعدی نمانید.
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {warningSigns.map((item, index) => (
                            <div key={index} className="flex items-start gap-3">
                                <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-red-400" />
                                <span className="text-sm leading-8 text-[#716B78]">
                                    {item}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BIRTH PREPARATION */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 max-w-2xl">
                        <span className="text-sm font-semibold text-[#62527A]">
                            نزدیک شدن به زایمان
                        </span>

                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            برای روز زایمان آماده باشید
                        </h2>

                        <p className="mt-4 text-sm leading-8 text-[#817A87]">
                            برنامه‌ریزی پیش از زایمان به مادر و خانواده کمک می‌کند
                            در زمان نیاز سریع‌تر به خدمات صحی دسترسی پیدا کنند.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                icon: Hospital,
                                title: "انتخاب مرکز صحی",
                                description:
                                    "مرکز صحی یا شفاخانه‌ای را مشخص کنید که خدمات زایمان و رسیدگی عاجل داشته باشد.",
                            },
                            {
                                icon: CalendarCheck,
                                title: "برنامه رفت‌وآمد",
                                description:
                                    "برای انتقال به مرکز صحی، وسیله رفت‌وآمد و فرد همراه را از قبل تعیین کنید.",
                            },
                            {
                                icon: Baby,
                                title: "وسایل مادر و نوزاد",
                                description:
                                    "لباس، وسایل بهداشتی و لوازم ضروری مادر و نوزاد را آماده کنید.",
                            },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-[#AFA0C8]/20 bg-white p-6"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-5 font-bold">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-8 text-[#817A87]">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* VIDEO LIBRARY */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <span className="text-sm font-semibold text-[#62527A]">
                                مرکز آموزش ویدیویی
                            </span>

                            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                                ویدیوهای آموزشی دوران بارداری
                            </h2>

                            <p className="mt-4 max-w-2xl text-sm leading-8 text-[#817A87]">
                                با تماشای ویدیوهای آموزشی، درباره مراقبت‌های دوران
                                بارداری، معاینات و سلامت مادر بیشتر بیاموزید.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[#62527A]">
                            <Video size={19} />
                            آموزش تصویری
                        </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        {videos.map((video) => (
                            <button
                                type="button"
                                key={video.id}
                                onClick={() => setSelectedVideo(video)}
                                className="group overflow-hidden rounded-[1.5rem] border border-[#AFA0C8]/20 bg-white text-right transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div
                                    className="relative aspect-video bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url(https://img.youtube.com/vi/${video.id}/hqdefault.jpg)`,
                                    }}
                                >
                                    <div className="absolute inset-0 bg-[#302B36]/25 transition group-hover:bg-[#302B36]/40" />

                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#62527A] shadow-lg transition group-hover:scale-110">
                                            <Play size={27} fill="currentColor" />
                                        </span>
                                    </div>

                                    <span className="absolute bottom-4 right-4 rounded-lg bg-black/60 px-3 py-1.5 text-xs text-white">
                                        پخش ویدیو
                                    </span>
                                </div>

                                <div className="p-6">
                                    <div className="mb-3 flex items-center gap-2">
                                        <span className="rounded-lg bg-[#AFA0C8]/15 px-3 py-1.5 text-xs font-semibold text-[#62527A]">
                                            {video.category}
                                        </span>
                                        <span className="text-xs text-[#9A929E]">
                                            {video.duration}
                                        </span>
                                    </div>

                                    <h3 className="text-lg font-bold text-[#302B36]">
                                        {video.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-8 text-[#817A87]">
                                        {video.description}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-[#AFA0C8]/15 pt-4">
                                        <span className="text-xs text-[#938B99]">
                                            {video.source}
                                        </span>

                                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#62527A]">
                                            تماشای ویدیو
                                            <ArrowLeft size={16} />
                                        </span>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    <p className="mt-5 text-xs leading-7 text-[#938B99]">
                        ویدیوهای فعلی انگلیسی هستند. در صورت موجود بودن زیرنویس،
                        می‌توانید از تنظیمات YouTube گزینه زیرنویس و ترجمه خودکار
                        را فعال کنید. ویدیوها برای آموزش عمومی هستند و جایگزین
                        مشوره متخصص صحی نمی‌شوند.
                    </p>

                </div>
            </section>

            {/* VIDEO MODAL */}
            {selectedVideo && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#302B36]/80 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedVideo(null)}
                >
                    <div
                        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
                            <div>
                                <h3 className="font-bold text-[#302B36]">
                                    {selectedVideo.title}
                                </h3>
                                <p className="mt-1 text-xs text-[#938B99]">
                                    {selectedVideo.source}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedVideo(null)}
                                aria-label="بستن ویدیو"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBF9F6] text-[#62527A] transition hover:bg-[#AFA0C8]/20"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        <div className="aspect-video w-full bg-black">
                            <iframe
                                className="h-full w-full"
                                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                                title={selectedVideo.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>

                        <div className="p-4 sm:p-5">
                            <p className="text-sm leading-7 text-[#817A87]">
                                {selectedVideo.description}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* FINAL NOTE */}
            <section className="px-4 pb-20 pt-8 sm:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#AFA0C8]/25 bg-white px-6 py-12 sm:px-12 sm:py-16">

                    <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#AFA0C8]/15 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

                    <div className="relative mx-auto max-w-3xl text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#AFA0C8]/15 text-[#62527A]">
                            <HeartPulse size={27} />
                        </div>

                        <h2 className="mt-6 text-2xl font-bold leading-relaxed sm:text-3xl">
                            هر روز، یک قدم برای سلامت مادر و جنین
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-[#77717D] sm:text-base">
                            مراقبت دوران بارداری یک مسیر پیوسته است. معاینات منظم،
                            آگاهی از تغییرات بدن و مراجعه به‌موقع به مرکز صحی
                            می‌تواند به تجربه سالم‌تر بارداری کمک کند.
                        </p>

                        <div className="mx-auto mt-8 h-px max-w-24 bg-[#AFA0C8]/50" />

                        <p className="mt-5 text-xs font-medium text-[#938B99]">
                            مادر؛ همراه تو در مسیر بارداری
                        </p>
                    </div>
                </div>
            </section>

        </main>
    );
}

function PillIcon() {
    return <Stethoscope size={22} />;
}
