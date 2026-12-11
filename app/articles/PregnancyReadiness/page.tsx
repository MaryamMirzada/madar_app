
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Heart,
    Baby,
    CalendarDays,
    ClipboardCheck,
    Hospital,
    Phone,
    AlertTriangle,
    CheckCircle2,
    ChevronDown,
    ChevronLeft,
    Clock,
    BriefcaseMedical,
    UserRound,
    ShieldCheck,
    BookOpen,
    HandHeart,
    FileText,
    Activity,
    Package,
    Plus,
} from "lucide-react";

const preparationSections = [
    {
        id: "signs",
        number: "۰۱",
        title: "نشانه‌های نزدیک‌شدن زایمان",
        description: "با نشانه‌هایی آشنا شوید که ممکن است خبر از آغاز زایمان بدهند.",
        icon: Activity,
        color: "bg-[#F1ECF7] text-[#62527A]",
        items: [
            {
                title: "منقبض‌شدن منظم رحم",
                text: "شکم به شکل منظم سفت می‌شود و سپس دوباره نرم می‌گردد. با نزدیک‌شدن زایمان، دردها معمولاً منظم‌تر، طولانی‌تر و شدیدتر می‌شوند.",
            },
            {
                title: "پایین‌آمدن نوزاد",
                text: "ممکن است مادر احساس کند شکم پایین‌تر آمده و نفس‌کشیدن برایش آسان‌تر شده است.",
            },
            {
                title: "خروج ترشحات مخاطی",
                text: "ترشحات غلیظ و ژله‌مانند، گاهی همراه با رگه‌های کم خون، ممکن است خارج شود. این نشانه به‌تنهایی زمان دقیق زایمان را مشخص نمی‌کند.",
            },
            {
                title: "پاره‌شدن کیسه آب",
                text: "ممکن است آب به شکل یک‌باره یا آهسته از مهبل خارج شود. در این حالت، حتی اگر درد نداشته باشید، با شفاخانه یا قابله تماس بگیرید و برای معاینه مراجعه کنید.",
            },
        ],
    },
    {
        id: "hospital",
        number: "۰۲",
        title: "چه وقت به شفاخانه برویم؟",
        description: "دانستن زمان مناسب مراجعه، به مادر و نوزاد کمک می‌کند مراقبت به‌موقع دریافت کنند.",
        icon: Hospital,
        color: "bg-[#EAF2ED] text-[#62836E]",
        items: [
            {
                title: "دردهای منظم زایمان",
                text: "اگر دردها منظم و پی‌هم شده‌اند، فاصله و شدت آن‌ها را یادداشت کنید و طبق راهنمایی داکتر یا قابله به شفاخانه مراجعه کنید. اگر زایمان اول شما نیست یا از شفاخانه دور هستید، زودتر تماس بگیرید.",
            },
            {
                title: "خروج آب از رحم",
                text: "در صورت خروج آب، منتظر شروع دردها نمانید. زمان شروع، رنگ و بوی مایع را یادداشت کنید و با مرکز صحی تماس بگیرید.",
            },
            {
                title: "کاهش حرکت نوزاد",
                text: "اگر حرکت نوزاد نسبت به حالت معمول کمتر شده یا احساس می‌کنید حرکت نمی‌کند، فوراً برای معاینه مراجعه کنید. تا روز بعد منتظر نمانید.",
            },
            {
                title: "خون‌ریزی",
                text: "خون‌ریزی از مهبل در دوران بارداری نیاز به بررسی فوری دارد؛ به‌خصوص اگر خون‌ریزی زیاد باشد یا با درد همراه باشد.",
            },
        ],
    },
    {
        id: "bag",
        number: "۰۳",
        title: "بکس زایمان را آماده کنید",
        description: "بهتر است بکس زایمان را پیش از رسیدن به هفته‌های آخر آماده بسازید.",
        icon: BriefcaseMedical,
        color: "bg-[#F8F0E8] text-[#A47750]",
        items: [
            {
                title: "وسایل مادر",
                text: "لباس راحت و پاک، چادر یا لباس مناسب، لباس زیر، نوار بهداشتی مخصوص پس از زایمان، دمپایی، وسایل حفظ‌الصحه، مسواک و خمیر دندان.",
            },
            {
                title: "وسایل نوزاد",
                text: "لباس نوزادی، دستکش و جوراب، کلاه نرم، پوشک، دستمال پاک و پتوی مناسب فصل.",
            },
            {
                title: "اسناد و مدارک",
                text: "کارت مراقبت‌های بارداری، نتایج معاینات و سونوگرافی، تذکره یا مدرک شناسایی و شماره تماس افراد ضروری.",
            },
            {
                title: "وسایل همراه",
                text: "آب آشامیدنی، خوراک سبک برای همراه در صورت نیاز، موبایل، چارجر و مقداری پول نقد.",
            },
        ],
    },
    {
        id: "birth-plan",
        number: "۰۴",
        title: "برای روز زایمان برنامه داشته باشید",
        description: "پیش از آغاز دردها، درباره محل زایمان و راه رسیدن به آن تصمیم بگیرید.",
        icon: ClipboardCheck,
        color: "bg-[#EEF0F8] text-[#66739A]",
        items: [
            {
                title: "محل زایمان را مشخص کنید",
                text: "با داکتر یا قابله درباره محل مناسب زایمان صحبت کنید. مرکزی را انتخاب کنید که امکانات مراقبت از مادر و نوزاد را داشته باشد.",
            },
            {
                title: "راه رفت‌وآمد را تعیین کنید",
                text: "وسیله رفت‌وآمد و مسیر رسیدن به شفاخانه را از پیش مشخص کنید؛ به‌خصوص اگر شب یا در هوای نامناسب نیاز به مراجعه پیدا شد.",
            },
            {
                title: "فرد همراه را انتخاب کنید",
                text: "با یکی از اعضای خانواده یا فرد مورد اعتماد هماهنگ کنید تا هنگام نیاز در کنار شما باشد.",
            },
            {
                title: "شماره‌های ضروری را ذخیره کنید",
                text: "شماره شفاخانه، قابله، داکتر و فردی را که در انتقال شما کمک می‌کند، در موبایل و یک کاغذ جداگانه نگهداری کنید.",
            },
        ],
    },
    {
        id: "family",
        number: "۰۵",
        title: "آماده‌سازی خانواده",
        description: "کمک خانواده در روزهای زایمان و پس از آن بسیار ارزشمند است.",
        icon: HandHeart,
        color: "bg-[#F6EDF1] text-[#A66D87]",
        items: [
            {
                title: "مسؤولیت‌ها را تقسیم کنید",
                text: "از پیش مشخص کنید چه کسی شما را به شفاخانه می‌رساند، از کودکان دیگر مراقبت می‌کند و در خانه کمک می‌نماید.",
            },
            {
                title: "برای روزهای نخست برنامه داشته باشید",
                text: "برای آماده‌کردن غذا، کارهای خانه و استراحت مادر از اعضای خانواده کمک بخواهید.",
            },
            {
                title: "از آرامش مادر حمایت کنید",
                text: "مادر به حمایت عاطفی، محیط آرام، غذای مناسب و فرصت کافی برای استراحت نیاز دارد.",
            },
        ],
    },
    {
        id: "after",
        number: "۰۶",
        title: "آماده‌گی برای مراقبت پس از زایمان",
        description: "مراقبت از مادر و نوزاد پس از تولد نیز به اندازه روز زایمان اهمیت دارد.",
        icon: Baby,
        color: "bg-[#EDF3F2] text-[#648C83]",
        items: [
            {
                title: "تماس پوست با پوست",
                text: "در صورت مناسب‌بودن وضعیت مادر و نوزاد، تماس پوست با پوست پس از تولد به گرم‌ماندن نوزاد و آغاز شیردهی کمک می‌کند.",
            },
            {
                title: "شروع شیردهی",
                text: "در صورت امکان، شیردهی را در ساعت نخست پس از تولد آغاز کنید و از قابله برای درست‌گرفتن پستان توسط نوزاد کمک بگیرید.",
            },
            {
                title: "معاینه مادر و نوزاد",
                text: "پیش از رخصت‌شدن، درباره وضعیت مادر، تغذیه نوزاد، مراقبت از بند ناف و زمان مراجعه بعدی از کارمندان صحی معلومات بگیرید.",
            },
            {
                title: "مراقبت از مادر در خانه",
                text: "خون‌ریزی، تب، درد شدید، سردرد شدید یا مشکلات تنفسی پس از زایمان را جدی بگیرید و در صورت بروز، فوراً کمک صحی دریافت کنید.",
            },
        ],
    },
];

const motherChecklist = [
    "لباس راحت و پاک",
    "لباس زیر و نوار بهداشتی",
    "چادر یا لباس مناسب",
    "دمپایی",
    "مسواک و خمیر دندان",
    "وسایل حفظ‌الصحه شخصی",
    "کارت مراقبت‌های بارداری",
    "نتایج معاینات و سونوگرافی",
    "مدرک شناسایی",
    "موبایل و چارجر",
];

const babyChecklist = [
    "دو یا سه دست لباس نوزادی",
    "کلاه نرم",
    "دستکش و جوراب",
    "پوشک نوزادی",
    "دستمال پاک",
    "پتوی مناسب فصل",
];

const emergencySigns = [
    "خون‌ریزی از مهبل",
    "کاهش یا توقف حرکت نوزاد",
    "سردرد شدید یا تاری دید",
    "درد شدید و دوامدار شکم",
    "تب یا تشنج",
    "مشکل تنفس یا درد قفسه سینه",
    "خروج آب از رحم",
];

export default function PregnancyReadiness() {
    const [activeTab, setActiveTab] = useState("all");
    const [completed, setCompleted] = useState<string[]>([]);
    const [openSection, setOpenSection] = useState<string | null>("signs");

    const allChecklist = [...motherChecklist, ...babyChecklist];
    const progress = Math.round(
        (completed.length / allChecklist.length) * 100
    );

    const toggleItem = (item: string) => {
        setCompleted((current) =>
            current.includes(item)
                ? current.filter((value) => value !== item)
                : [...current, item]
        );
    };

    const visibleSections =
        activeTab === "all"
            ? preparationSections
            : preparationSections.filter((section) => section.id === activeTab);

    return (
        <main dir="rtl" className="min-h-screen bg-[#FBF9F6] text-[#302B36]">
            {/* Hero */}
            <section className="px-4 pb-12 pt-8 sm:px-8 sm:pt-12">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-7 flex items-center gap-2 text-sm text-[#81798A]">
                        <Link href="/" className="transition hover:text-[#62527A]">
                            خانه
                        </Link>
                        <ChevronLeft size={15} />
                        <Link href="/articles" className="transition hover:text-[#62527A]">
                            کتابخانه صحی
                        </Link>
                        <ChevronLeft size={15} />
                        <span className="text-[#62527A]">آماده‌گی برای زایمان</span>
                    </div>

                    <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-[#F0ECF5] px-6 py-9 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-14 lg:py-14">
                        <div>
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[#62527A]">
                                <Heart size={16} />
                                راهنمای مادران
                            </div>

                            <h1 className="max-w-2xl text-3xl font-bold leading-[1.7] text-[#302B36] sm:text-4xl lg:text-[46px]">
                                با آرامش و آماده‌گی،
                                <span className="block text-[#62527A]">
                                    به استقبال روز زایمان بروید
                                </span>
                            </h1>

                            <p className="mt-5 max-w-xl text-base leading-8 text-[#716A79] sm:text-lg">
                                دانستن نشانه‌های زایمان، آماده‌کردن وسایل ضروری و داشتن یک
                                برنامه مناسب، به شما کمک می‌کند این مرحله مهم را با آگاهی
                                بیشتری سپری کنید.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <a
                                    href="#checklist"
                                    className="inline-flex items-center gap-2 rounded-full bg-[#62527A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#514267]"
                                >
                                    آماده‌کردن بکس زایمان
                                    <ChevronLeft size={17} />
                                </a>
                                <a
                                    href="#warning-signs"
                                    className="inline-flex items-center gap-2 rounded-full border border-[#D8D0E2] bg-white px-6 py-3.5 text-sm font-semibold text-[#62527A] transition hover:bg-[#F8F5FA]"
                                >
                                    نشانه‌های خطر
                                </a>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-sm">
                            <div className="absolute inset-5 rounded-full bg-[#D9CFE7] blur-2xl" />
                            <div className="relative flex aspect-square items-center justify-center rounded-full bg-white/70">
                                <div className="flex h-52 w-52 items-center justify-center rounded-full bg-[#E5DDEC] sm:h-64 sm:w-64">
                                    <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#62527A] text-white sm:h-48 sm:w-48">
                                        <Baby size={100} strokeWidth={1.15} />
                                    </div>
                                </div>
                                <div className="absolute bottom-7 right-0 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-sm">
                                    <ShieldCheck className="text-[#779783]" size={21} />
                                    <span className="text-sm font-semibold text-[#51475D]">
                                        آگاهی و آماده‌گی
                                    </span>
                                </div>
                                <div className="absolute left-0 top-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#A28BB8] shadow-sm">
                                    <Heart size={25} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Intro cards */}
            <section className="px-4 py-8 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-7">
                        <p className="text-sm font-semibold text-[#8A789F]">
                            قدم‌به‌قدم تا روز زایمان
                        </p>
                        <h2 className="mt-2 text-2xl font-bold text-[#302B36] sm:text-3xl">
                            از کجا آماده‌گی را آغاز کنیم؟
                        </h2>
                        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#827A88]">
                            آماده‌گی برای زایمان تنها خرید وسایل نیست؛ آگاهی از وضعیت صحی،
                            انتخاب محل مناسب و هماهنگی با خانواده نیز اهمیت دارد.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            {
                                icon: CalendarDays,
                                title: "مراجعه‌های صحی",
                                text: "معاینات منظم بارداری را ادامه دهید.",
                            },
                            {
                                icon: Hospital,
                                title: "انتخاب شفاخانه",
                                text: "محل زایمان و راه رسیدن به آن را مشخص کنید.",
                            },
                            {
                                icon: Package,
                                title: "بکس زایمان",
                                text: "وسایل ضروری مادر و نوزاد را آماده کنید.",
                            },
                            {
                                icon: HandHeart,
                                title: "حمایت خانواده",
                                text: "برای روز زایمان و پس از آن هماهنگ شوید.",
                            },
                        ].map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-[#EEE9F0] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A]">
                                        <Icon size={22} />
                                    </div>
                                    <h3 className="font-bold">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-7 text-[#827A88]">
                                        {item.text}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Main topics */}
            <section className="px-4 py-12 sm:px-8" id="topics">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-7">
                        <p className="text-sm font-semibold text-[#8A789F]">
                            معلومات ضروری
                        </p>
                        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                            موضوعاتی که هر مادر باید بداند
                        </h2>
                    </div>

                    <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
                        <button
                            onClick={() => setActiveTab("all")}
                            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${activeTab === "all"
                                ? "bg-[#62527A] text-white"
                                : "border border-[#E8E1EC] bg-white text-[#716A79]"
                                }`}
                        >
                            همه موضوعات
                        </button>
                        {preparationSections.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => setActiveTab(section.id)}
                                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${activeTab === section.id
                                    ? "bg-[#62527A] text-white"
                                    : "border border-[#E8E1EC] bg-white text-[#716A79]"
                                    }`}
                            >
                                {section.title}
                            </button>
                        ))}
                    </div>

                    <div className="space-y-4">
                        {visibleSections.map((section) => {
                            const Icon = section.icon;
                            const isOpen = openSection === section.id;

                            return (
                                <div
                                    key={section.id}
                                    className="overflow-hidden rounded-2xl border border-[#ECE7EF] bg-white"
                                >
                                    <button
                                        onClick={() =>
                                            setOpenSection(isOpen ? null : section.id)
                                        }
                                        className="flex w-full items-center gap-4 p-5 text-right sm:p-6"
                                        aria-expanded={isOpen}
                                    >
                                        <div
                                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${section.color}`}
                                        >
                                            <Icon size={23} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="mb-1 text-xs font-semibold text-[#A69BAD]">
                                                موضوع {section.number}
                                            </div>
                                            <h3 className="text-base font-bold text-[#302B36] sm:text-lg">
                                                {section.title}
                                            </h3>
                                            <p className="mt-1 text-sm leading-6 text-[#89818F]">
                                                {section.description}
                                            </p>
                                        </div>

                                        <ChevronDown
                                            size={21}
                                            className={`shrink-0 text-[#8D8297] transition-transform ${isOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>

                                    {isOpen && (
                                        <div className="border-t border-[#F0ECF2] px-5 pb-5 pt-2 sm:px-6">
                                            <div className="grid gap-3 pt-3 sm:grid-cols-2">
                                                {section.items.map((item, index) => (
                                                    <div
                                                        key={item.title}
                                                        className="rounded-xl bg-[#FBF9FC] p-4"
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EEE8F4] text-xs font-bold text-[#62527A]">
                                                                {index + 1}
                                                            </span>
                                                            <div>
                                                                <h4 className="font-semibold text-[#494151]">
                                                                    {item.title}
                                                                </h4>
                                                                <p className="mt-2 text-sm leading-7 text-[#817987]">
                                                                    {item.text}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Checklist */}
            <section className="px-4 py-12 sm:px-8" id="checklist">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-7 lg:grid-cols-[0.75fr_1.25fr]">
                        <div className="rounded-[2rem] bg-[#62527A] p-7 text-white sm:p-9">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                                <ClipboardCheck size={25} />
                            </div>
                            <h2 className="mt-6 text-2xl font-bold">
                                فهرست آماده‌گی بکس زایمان
                            </h2>
                            <p className="mt-3 text-sm leading-7 text-white/75">
                                هر وسیله‌ای را که آماده کردید، علامت بزنید تا بدانید چه چیزهایی
                                باقی مانده است.
                            </p>

                            <div className="mt-9">
                                <div className="mb-3 flex items-center justify-between text-sm">
                                    <span>میزان آماده‌گی شما</span>
                                    <span className="font-bold" dir="ltr">
                                        {progress}%
                                    </span>
                                </div>
                                <div className="h-2.5 overflow-hidden rounded-full bg-white/20">
                                    <div
                                        className="h-full rounded-full bg-[#B8D0BF] transition-all"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                                <p className="mt-3 text-xs text-white/65">
                                    {completed.length} مورد از {allChecklist.length} مورد آماده شده است.
                                </p>
                            </div>

                            <div className="mt-8 rounded-2xl bg-white/10 p-4">
                                <div className="flex items-start gap-3">
                                    <Heart size={19} className="mt-1 shrink-0" />
                                    <p className="text-sm leading-7 text-white/85">
                                        بهتر است بکس زایمان را چند هفته پیش از زمان احتمالی زایمان
                                        آماده کنید تا در وقت ضرورت با عجله روبه‌رو نشوید.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-[2rem] border border-[#ECE7EF] bg-white p-6 sm:p-8">
                            <div className="mb-7">
                                <h3 className="text-xl font-bold">وسایل مورد نیاز مادر</h3>
                                <p className="mt-2 text-sm text-[#89818F]">
                                    موارد آماده‌شده را علامت بزنید.
                                </p>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                {motherChecklist.map((item) => (
                                    <label
                                        key={item}
                                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition ${completed.includes(item)
                                            ? "border-[#C8D9CB] bg-[#F1F6F1]"
                                            : "border-[#EEEAF0] bg-[#FCFBFC] hover:border-[#CFC3DC]"
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={completed.includes(item)}
                                            onChange={() => toggleItem(item)}
                                            className="h-4 w-4 accent-[#62527A]"
                                        />
                                        <span
                                            className={`text-sm ${completed.includes(item)
                                                ? "text-[#77917D] line-through"
                                                : "text-[#514A58]"
                                                }`}
                                        >
                                            {item}
                                        </span>
                                    </label>
                                ))}
                            </div>

                            <div className="mb-5 mt-9">
                                <h3 className="text-xl font-bold">وسایل مورد نیاز نوزاد</h3>
                                <p className="mt-2 text-sm text-[#89818F]">
                                    وسایل نوزاد را نیز جداگانه آماده کنید.
                                </p>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                {babyChecklist.map((item) => (
                                    <label
                                        key={item}
                                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition ${completed.includes(item)
                                            ? "border-[#C8D9CB] bg-[#F1F6F1]"
                                            : "border-[#EEEAF0] bg-[#FCFBFC] hover:border-[#CFC3DC]"
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={completed.includes(item)}
                                            onChange={() => toggleItem(item)}
                                            className="h-4 w-4 accent-[#62527A]"
                                        />
                                        <span
                                            className={`text-sm ${completed.includes(item)
                                                ? "text-[#77917D] line-through"
                                                : "text-[#514A58]"
                                                }`}
                                        >
                                            {item}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Warning signs */}
            <section className="px-4 py-12 sm:px-8" id="warning-signs">
                <div className="mx-auto max-w-7xl">
                    <div className="overflow-hidden rounded-[2rem] border border-[#F0D8D4] bg-[#FFF7F5] p-6 sm:p-9">
                        <div className="flex flex-col gap-6 md:flex-row md:items-start">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FBE5E1] text-[#B65E55]">
                                <AlertTriangle size={27} />
                            </div>

                            <div className="flex-1">
                                <p className="text-sm font-semibold text-[#B65E55]">
                                    معلومات مهم برای حفظ سلامت مادر و نوزاد
                                </p>
                                <h2 className="mt-2 text-2xl font-bold text-[#593D3A]">
                                    این نشانه‌ها را نادیده نگیرید
                                </h2>
                                <p className="mt-3 max-w-3xl text-sm leading-7 text-[#856B67]">
                                    در صورت مشاهده هر یک از نشانه‌های زیر، منتظر نوبت بعدی معاینه
                                    نمانید. فوراً به نزدیک‌ترین مرکز صحی یا شفاخانه مراجعه کنید
                                    یا کمک عاجل بخواهید.
                                </p>

                                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                    {emergencySigns.map((sign) => (
                                        <div
                                            key={sign}
                                            className="flex items-center gap-3 rounded-xl border border-[#F2DFDC] bg-white/80 p-3.5"
                                        >
                                            <AlertTriangle
                                                size={17}
                                                className="shrink-0 text-[#C16F63]"
                                            />
                                            <span className="text-sm text-[#634D49]">{sign}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 rounded-xl bg-[#FBE8E4] p-4 text-sm leading-7 text-[#81554F]">
                                    <strong>به یاد داشته باشید:</strong> اگر احساس می‌کنید وضعیت
                                    شما یا نوزاد عادی نیست، حتی اگر نشانه‌ای در این فهرست وجود
                                    نداشته باشد، برای دریافت کمک صحی اقدام کنید.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Questions */}
            <section className="px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-7 text-center">
                        <p className="text-sm font-semibold text-[#8A789F]">
                            پرسش‌های رایج
                        </p>
                        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                            پاسخ به پرسش‌های مادران
                        </h2>
                    </div>

                    <div className="space-y-3">
                        {[
                            {
                                q: "از چه زمانی باید بکس زایمان را آماده کنم؟",
                                a: "بهتر است پیش از رسیدن به هفته‌های آخر بارداری، بکس زایمان را آماده کنید. اگر احتمال زایمان زودرس وجود دارد، با راهنمایی داکتر یا قابله زودتر آماده‌گی بگیرید.",
                            },
                            {
                                q: "آیا خروج ترشحات مخاطی به معنای آغاز فوری زایمان است؟",
                                a: "خیر. خروج ترشحات مخاطی ممکن است چند روز پیش از زایمان رخ دهد و به‌تنهایی نشان نمی‌دهد که زایمان فوراً آغاز می‌شود.",
                            },
                            {
                                q: "اگر کیسه آب پاره شود اما درد نداشته باشم، چه کنم؟",
                                a: "در این حالت منتظر آغاز دردها نمانید. با شفاخانه یا قابله تماس بگیرید و برای بررسی وضعیت مادر و نوزاد مراجعه کنید.",
                            },
                            {
                                q: "آیا می‌توانم در خانه زایمان کنم؟",
                                a: "محل زایمان باید با درنظرداشت وضعیت صحی مادر و نوزاد و دسترسی به مراقبت‌های عاجل انتخاب شود. درباره محل مناسب با داکتر یا قابله مشوره کنید. در صورت بروز عوارض، دسترسی فوری به خدمات صحی ضروری است.",
                            },
                            {
                                q: "پس از زایمان چه زمانی باید دوباره معاینه شوم؟",
                                a: "مراقبت پس از زایمان باید طبق برنامه مرکز صحی انجام شود. پیش از رخصت‌شدن، زمان مراجعه بعدی مادر و نوزاد را از کارمند صحی بپرسید.",
                            },
                        ].map((item, index) => (
                            <details
                                key={index}
                                className="group rounded-2xl border border-[#ECE7EF] bg-white p-5"
                            >
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#494151]">
                                    <span>{item.q}</span>
                                    <Plus
                                        size={19}
                                        className="shrink-0 text-[#8B789F] transition-transform group-open:rotate-45"
                                    />
                                </summary>
                                <p className="mt-4 border-t border-[#F0ECF2] pt-4 text-sm leading-8 text-[#817987]">
                                    {item.a}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="px-4 pb-20 pt-8 sm:px-8">
                <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#F0ECF5] px-6 py-10 text-center sm:px-12 sm:py-14">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#62527A]">
                        <Heart size={27} />
                    </div>
                    <h2 className="mt-5 text-2xl font-bold text-[#302B36] sm:text-3xl">
                        مراقبت از خود و نوزادتان را ادامه دهید
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#817987]">
                        معاینات بارداری را به‌موقع انجام دهید، پرسش‌های خود را با داکتر یا
                        قابله در میان بگذارید و برای روز زایمان با آگاهی آماده شوید.
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <Link
                            href="/articles/PregnancyExaminations"
                            className="inline-flex items-center gap-2 rounded-full bg-[#62527A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#514267]"
                        >
                            <CalendarDays size={17} />
                            معاینات بارداری
                        </Link>
                        <Link
                            href="/articles"
                            className="inline-flex items-center gap-2 rounded-full border border-[#D8D0E2] bg-white px-6 py-3.5 text-sm font-semibold text-[#62527A] transition hover:bg-[#F9F6FB]"
                        >
                            <BookOpen size={17} />
                            کتابخانه صحی
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
