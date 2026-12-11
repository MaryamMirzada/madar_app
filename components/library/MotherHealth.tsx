
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
    Heart,
    HeartPulse,
    Search,
    Check,
    ChevronDown,
    ChevronLeft,
    CircleAlert,
    Stethoscope,
    Apple,
    Droplets,
    Moon,
    Brain,
    ShieldCheck,
    CalendarDays,
    Activity,
    HandHeart,
    ClipboardCheck,
    Baby,
    Flower2,
    X,
    Sun,
    Footprints,
    ArrowUpLeft,
    Sparkles,
    Clock3,
    Plus,
} from "lucide-react";

type Topic = {
    id: string;
    title: string;
    category: string;
    summary: string;
    icon: typeof Heart;
    points: string[];
    warning?: string;
};

const topics: Topic[] = [
    {
        id: "recovery",
        title: "مراقبت از بدن پس از زایمان",
        category: "مراقبت جسمی",
        summary: "بدن مادر پس از زایمان به زمان، استراحت و مراقبت مناسب نیاز دارد.",
        icon: HeartPulse,
        points: [
            "پس از زایمان مطابق توصیه داکتر یا قابله استراحت کنید.",
            "فعالیت‌های روزانه را به‌آرامی و مطابق توان بدن آغاز نمایید.",
            "برای بررسی وضعیت بخیه‌ها یا زخم زایمان به مرکز صحی مراجعه کنید.",
            "از بلند کردن اجسام سنگین در دوره بهبودی خودداری کنید.",
            "در صورت افزایش درد، سرخی، تورم یا ترشح غیرعادی زخم، کمک طبی بگیرید.",
        ],
    },
    {
        id: "nutrition",
        title: "تغذیه سالم مادر",
        category: "تغذیه",
        summary: "غذای متنوع و کافی به بهبودی بدن و تأمین انرژی مادر کمک می‌کند.",
        icon: Apple,
        points: [
            "از سبزیجات، میوه‌ها، حبوبات و غذاهای متنوع استفاده کنید.",
            "مواد غذایی دارای پروتین مانند تخم‌مرغ، لوبیا، گوشت و لبنیات مصرف کنید.",
            "غذاهای دارای آهن مانند گوشت، عدس و سبزیجات برگ‌سبز را در برنامه غذایی بگنجانید.",
            "وعده‌های غذایی را حذف نکنید.",
            "مکمل‌ها را مطابق دستور داکتر مصرف کنید.",
        ],
    },
    {
        id: "hydration",
        title: "آب و مایعات کافی",
        category: "تغذیه",
        summary: "نوشیدن مایعات کافی به حفظ آب بدن کمک می‌کند.",
        icon: Droplets,
        points: [
            "در طول روز آب کافی بنوشید.",
            "در زمان شیردهی به احساس تشنگی خود توجه کنید.",
            "از غذاها و نوشیدنی‌های سالم استفاده نمایید.",
            "در صورت نشانه‌های کم‌آبی با کارمند صحی مشوره کنید.",
        ],
    },
    {
        id: "breastfeeding",
        title: "سلامت مادر در دوران شیردهی",
        category: "شیردهی",
        summary: "شیردهی می‌تواند به مراقبت و حمایت مناسب از مادر نیاز داشته باشد.",
        icon: Baby,
        points: [
            "برای شیردهی وضعیت راحتی برای بدن خود انتخاب کنید.",
            "در صورت درد دوام‌دار سینه یا زخم نوک سینه، مشوره بگیرید.",
            "اگر سینه سرخ، گرم و دردناک شده و تب دارید، به داکتر مراجعه کنید.",
            "برای شیردهی منظم، حمایت خانواده و فرصت استراحت مهم است.",
            "در صورت نگرانی درباره مقدار شیر با قابله مشوره کنید.",
        ],
        warning: "تب همراه با درد، سرخی یا گرمی سینه ممکن است نشانه عفونت باشد و باید بررسی شود.",
    },
    {
        id: "sleep",
        title: "استراحت و خواب مادر",
        category: "مراقبت روزانه",
        summary: "استراحت کافی در روند بهبودی جسمی و روانی مادر نقش دارد.",
        icon: Moon,
        points: [
            "هر زمان که فرصت مناسب داشتید، استراحت کنید.",
            "از اعضای خانواده برای مراقبت از نوزاد کمک بخواهید.",
            "فعالیت‌های غیرضروری را در روزهای نخست کاهش دهید.",
            "برای استراحت محیط آرام ایجاد کنید.",
            "اگر بی‌خوابی شدید یا خستگی غیرعادی دوام دارد، با داکتر مشوره کنید.",
        ],
    },
    {
        id: "mental-health",
        title: "سلامت روان و احساسات مادر",
        category: "سلامت روان",
        summary: "تغییرات احساسی پس از زایمان ممکن است رخ دهد و مادر به حمایت نیاز دارد.",
        icon: Brain,
        points: [
            "احساسات خود را با فرد مورد اعتماد در میان بگذارید.",
            "برای خود فرصت استراحت و آرامش فراهم کنید.",
            "از خانواده برای مراقبت از نوزاد کمک بخواهید.",
            "اگر غم، نگرانی یا اضطراب شدید و دوام‌دار دارید، کمک تخصصی بگیرید.",
            "درخواست کمک نشانه ضعف نیست.",
        ],
        warning: "افکار آسیب رساندن به خود یا نوزاد، نیازمند دریافت کمک فوری است.",
    },
    {
        id: "hygiene",
        title: "بهداشت شخصی پس از زایمان",
        category: "بهداشت",
        summary: "رعایت پاکی شخصی به کاهش خطر عفونت و راحتی مادر کمک می‌کند.",
        icon: Flower2,
        points: [
            "دست‌ها را پیش و پس از تعویض نوار بهداشتی بشویید.",
            "نوار بهداشتی را به‌صورت منظم تعویض کنید.",
            "ناحیه تناسلی را مطابق توصیه قابله با آب پاک تمیز نگه دارید.",
            "از استفاده مواد معطر یا شست‌وشوی داخلی واژن خودداری کنید.",
            "لباس زیر پاک و راحت بپوشید.",
        ],
    },
    {
        id: "bleeding",
        title: "خون‌ریزی پس از زایمان",
        category: "نشانه‌های مهم",
        summary: "خون‌ریزی پس از زایمان طبیعی است، اما باید تغییرات آن بررسی شود.",
        icon: Activity,
        points: [
            "خون‌ریزی پس از زایمان معمولاً به‌تدریج کاهش می‌یابد.",
            "رنگ ترشحات ممکن است در طول زمان تغییر کند.",
            "مقدار خون‌ریزی و تغییرات غیرعادی را زیر نظر داشته باشید.",
            "در صورت بوی بد ترشحات یا افزایش خون‌ریزی، مشوره طبی بگیرید.",
        ],
        warning: "خون‌ریزی بسیار شدید یا دفع لخته‌های بزرگ نیازمند کمک فوری طبی است.",
    },
    {
        id: "movement",
        title: "فعالیت بدنی و حرکت",
        category: "مراقبت جسمی",
        summary: "بازگشت تدریجی به فعالیت بدنی باید متناسب با وضعیت مادر باشد.",
        icon: Footprints,
        points: [
            "در صورت اجازه کارمند صحی، با قدم‌زدن کوتاه آغاز کنید.",
            "فعالیت‌ها را به‌آرامی افزایش دهید.",
            "از ورزش سنگین تا زمان بهبودی خودداری کنید.",
            "در صورت سرگیجه، درد یا خون‌ریزی هنگام فعالیت، توقف کنید.",
            "پس از زایمان با عملیات برای آغاز فعالیت بدنی مشوره بگیرید.",
        ],
    },
    {
        id: "checkups",
        title: "معاینات مادر پس از زایمان",
        category: "معاینات",
        summary: "معاینات پس از زایمان برای بررسی بهبودی جسمی و روانی مادر ضروری است.",
        icon: Stethoscope,
        points: [
            "پس از زایمان مطابق برنامه مرکز صحی برای معاینه مراجعه کنید.",
            "فشار خون و وضعیت عمومی بدن بررسی شود.",
            "وضعیت زخم، خون‌ریزی و نشانه‌های عفونت بررسی گردد.",
            "در مورد تغذیه، شیردهی و سلامت روان صحبت کنید.",
            "در صورت داشتن مشکل خاص، برنامه معاینات خود را با داکتر تنظیم کنید.",
        ],
    },
    {
        id: "family-planning",
        title: "تنظیم خانواده پس از زایمان",
        category: "مراقبت ویژه",
        summary: "درباره فاصله میان بارداری‌ها و روش مناسب تنظیم خانواده معلومات بگیرید.",
        icon: ShieldCheck,
        points: [
            "بارداری دوباره ممکن است پیش از بازگشت نخستین عادت ماهوار رخ دهد.",
            "شیردهی به‌تنهایی در همه شرایط از بارداری جلوگیری نمی‌کند.",
            "روش‌های مناسب تنظیم خانواده را با داکتر یا قابله بررسی کنید.",
            "انتخاب روش باید با وضعیت صحی و شیردهی هماهنگ باشد.",
            "درباره زمان مناسب بارداری بعدی مشوره طبی دریافت کنید.",
        ],
    },
    {
        id: "family-support",
        title: "حمایت خانواده از مادر",
        category: "مراقبت ویژه",
        summary: "همکاری خانواده می‌تواند دوره بهبودی مادر را آسان‌تر سازد.",
        icon: HandHeart,
        points: [
            "در کارهای خانه به مادر کمک کنید.",
            "برای استراحت مادر فرصت مناسب فراهم سازید.",
            "در مراقبت از نوزاد همکاری کنید.",
            "به احساسات و نگرانی‌های مادر گوش دهید.",
            "مادر را برای دریافت معاینات و کمک طبی حمایت کنید.",
        ],
    },
];

const categories = [
    "همه",
    "مراقبت جسمی",
    "تغذیه",
    "شیردهی",
    "مراقبت روزانه",
    "سلامت روان",
    "بهداشت",
    "معاینات",
    "مراقبت ویژه",
    "نشانه‌های مهم",
];

const dailyTasks = [
    "خوردن غذای سالم و کافی",
    "نوشیدن آب و مایعات کافی",
    "داشتن فرصت استراحت",
    "رعایت بهداشت شخصی",
    "توجه به وضعیت جسمی و احساسات",
    "دریافت کمک و حمایت از خانواده",
];

const dangerSigns = [
    "خون‌ریزی بسیار شدید یا افزایش ناگهانی خون‌ریزی",
    "سردرد شدید یا تاری دید",
    "درد سینه یا مشکل در تنفس",
    "تشنج یا بی‌هوشی",
    "تب ۳۸ درجه سانتی‌گراد یا بیشتر",
    "درد شدید شکم یا درد شدید و غیرعادی",
    "سرخی، درد یا ترشح چرکی از زخم زایمان",
    "درد و تورم یک‌طرفه پا",
    "افکار آسیب رساندن به خود یا نوزاد",
];

export default function MotherHealth() {
    const [selectedCategory, setSelectedCategory] = useState("همه");
    const [search, setSearch] = useState("");
    const [openTopic, setOpenTopic] = useState<string | null>(null);
    const [completedTasks, setCompletedTasks] = useState<string[]>([]);
    const [activeTopic, setActiveTopic] = useState<Topic | null>(null);

    const filteredTopics = useMemo(() => {
        return topics.filter((topic) => {
            const matchesCategory =
                selectedCategory === "همه" || topic.category === selectedCategory;
            const query = search.trim().toLowerCase();

            return (
                matchesCategory &&
                (!query ||
                    topic.title.toLowerCase().includes(query) ||
                    topic.summary.toLowerCase().includes(query) ||
                    topic.points.some((point) => point.toLowerCase().includes(query)))
            );
        });
    }, [selectedCategory, search]);

    const progress = Math.round(
        (completedTasks.length / dailyTasks.length) * 100
    );

    function toggleTask(task: string) {
        setCompletedTasks((current) =>
            current.includes(task)
                ? current.filter((item) => item !== task)
                : [...current, task]
        );
    }

    return (
        <main dir="rtl" className="min-h-screen bg-[#FBF9F6] text-[#302B36]">
            {/* Compact header */}
            <header className="border-b border-[#EEE9F1] bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A]">
                            <HeartPulse size={22} />
                        </div>
                        <div>
                            <p className="text-sm font-extrabold">صحت مادر</p>
                            <p className="text-[10px] text-[#99919F]">راهنمای مراقبت و سلامت</p>
                        </div>
                    </div>
                    <Link
                        href="/services"
                        className="flex items-center gap-2 rounded-xl bg-[#F5F2F7] px-4 py-2.5 text-xs font-bold text-[#62527A] transition hover:bg-[#EDE7F3]"
                    >
                        خدمات مادر
                        <ChevronLeft size={15} />
                    </Link>
                </div>
            </header>

            {/* New editorial hero */}
            <section className="px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
                <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[2rem] bg-[#EDE8F2] md:grid-cols-[1.15fr_0.85fr]">
                    <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                        <span className="mb-5 flex w-fit items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold text-[#76638F]">
                            <Sparkles size={14} />
                            مراقبت از خود، بخشی از مادری است
                        </span>
                        <h1 className="max-w-xl text-3xl font-extrabold leading-[1.7] text-[#302B36] sm:text-4xl lg:text-[42px]">
                            سلامت تو مهم است،
                            <span className="block text-[#76638F]">مادر عزیز.</span>
                        </h1>
                        <p className="mt-4 max-w-lg text-sm leading-8 text-[#77717E] sm:text-base">
                            اینجا برای خودت وقت بگذار. درباره تغذیه، بهبودی پس از زایمان،
                            شیردهی، سلامت روان و مراقبت‌های ضروری مادر معلومات به‌دست بیاور.
                        </p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <a
                                href="#topics"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#504263]"
                            >
                                شروع مطالعه
                                <ArrowUpLeft size={17} />
                            </a>
                            <a
                                href="#danger"
                                className="inline-flex items-center gap-2 rounded-xl border border-[#CFC4D9] bg-white/70 px-5 py-3.5 text-sm font-bold text-[#62527A] transition hover:bg-white"
                            >
                                نشانه‌های خطر
                                <CircleAlert size={17} />
                            </a>
                        </div>
                        <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#D9D0E2] pt-6">
                            <div>
                                <p className="text-2xl font-extrabold text-[#62527A]">۱۲</p>
                                <p className="mt-1 text-xs text-[#89828F]">موضوع آموزشی</p>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-[#62527A]">۱۰+</p>
                                <p className="mt-1 text-xs text-[#89828F]">نکته مراقبتی</p>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-[#62527A]">۱</p>
                                <p className="mt-1 text-xs text-[#89828F]">چک‌لیست روزانه</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[#62527A] p-8 sm:min-h-[380px]">
                        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/15" />
                        <div className="absolute -bottom-24 -left-12 h-72 w-72 rounded-full border border-white/15" />
                        <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:h-72 sm:w-72">
                            <div className="flex h-48 w-48 flex-col items-center justify-center rounded-full bg-[#FBF9F6] text-center shadow-2xl sm:h-56 sm:w-56">
                                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#EDE8F2] text-[#62527A]">
                                    <HeartPulse size={38} strokeWidth={1.5} />
                                </div>
                                <p className="text-lg font-extrabold text-[#302B36]">مادر، مهم هستی</p>
                                <p className="mt-2 max-w-[145px] text-xs leading-6 text-[#89828F]">
                                    به جسم و روان خود نیز توجه کن.
                                </p>
                            </div>
                            <span className="absolute -right-2 top-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9EB7A5] text-white shadow-lg">
                                <Heart size={23} />
                            </span>
                            <span className="absolute -bottom-1 left-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#AFA0C8] text-white shadow-lg">
                                <Flower2 size={23} />
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick links */}
            <section className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 pb-12 sm:grid-cols-4 sm:px-8">
                {[
                    { title: "تغذیه مادر", icon: Apple, category: "تغذیه" },
                    { title: "سلامت روان", icon: Brain, category: "سلامت روان" },
                    { title: "شیردهی", icon: Baby, category: "شیردهی" },
                    { title: "معاینات", icon: Stethoscope, category: "معاینات" },
                ].map((item) => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.title}
                            type="button"
                            onClick={() => {
                                setSelectedCategory(item.category);
                                document.getElementById("topics")?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="flex items-center gap-3 rounded-2xl border border-[#EDE8F0] bg-white p-4 text-right transition hover:border-[#C9BED7] hover:shadow-md"
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A]">
                                <Icon size={21} />
                            </span>
                            <span className="text-xs font-bold sm:text-sm">{item.title}</span>
                            <ChevronLeft size={15} className="mr-auto text-[#AFA0C8]" />
                        </button>
                    );
                })}
            </section>

            {/* Topics section */}
            <section id="topics" className="mx-auto max-w-7xl scroll-mt-6 px-5 pb-16 sm:px-8">
                <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-xs font-bold text-[#9987B0]">کتاب‌خانه آموزشی</p>
                        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">مراقبت و سلامت مادر</h2>
                        <p className="mt-2 text-sm leading-7 text-[#89828F]">
                            برای مطالعه، یکی از موضوعات زیر را انتخاب کن.
                        </p>
                    </div>
                    <div className="relative w-full md:max-w-xs">
                        <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A69BAD]" />
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="جست‌وجو در موضوعات..."
                            className="w-full rounded-xl border border-[#E8E2EC] bg-white py-3.5 pr-11 pl-4 text-sm outline-none transition focus:border-[#AFA0C8] focus:ring-4 focus:ring-[#AFA0C8]/15"
                        />
                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8D8495]"
                                aria-label="پاک کردن جست‌وجو"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                </div>

                <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setSelectedCategory(category)}
                            className={`shrink-0 rounded-lg px-4 py-2.5 text-xs font-bold transition ${selectedCategory === category
                                    ? "bg-[#62527A] text-white"
                                    : "border border-[#E9E3ED] bg-white text-[#77717E] hover:border-[#AFA0C8]"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredTopics.map((topic, index) => {
                        const Icon = topic.icon;
                        return (
                            <button
                                key={topic.id}
                                type="button"
                                onClick={() => setActiveTopic(topic)}
                                className="group flex min-h-[174px] flex-col rounded-2xl border border-[#EDE8F0] bg-white p-5 text-right transition hover:-translate-y-1 hover:border-[#C9BED7] hover:shadow-lg"
                            >
                                <div className="flex w-full items-center justify-between">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EDF5] text-[#62527A] transition group-hover:bg-[#62527A] group-hover:text-white">
                                        <Icon size={22} />
                                    </span>
                                    <span className="text-[11px] text-[#B0A6B9]">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                </div>
                                <h3 className="mt-5 text-sm font-extrabold leading-7 text-[#302B36]">
                                    {topic.title}
                                </h3>
                                <p className="mt-1 line-clamp-2 text-xs leading-6 text-[#89828F]">
                                    {topic.summary}
                                </p>
                                <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-bold text-[#817092]">
                                    مطالعه موضوع
                                    <ChevronLeft size={15} />
                                </span>
                            </button>
                        );
                    })}
                </div>

                {filteredTopics.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-[#D9D0E2] bg-white p-12 text-center">
                        <Search size={30} className="mx-auto text-[#AFA0C8]" />
                        <p className="mt-4 font-bold">موضوعی پیدا نشد</p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setSelectedCategory("همه");
                            }}
                            className="mt-4 text-sm font-bold text-[#62527A]"
                        >
                            نمایش همه موضوعات
                        </button>
                    </div>
                )}
            </section>

            {/* Topic detail modal */}
            {activeTopic && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#211C29]/65 p-3 backdrop-blur-sm sm:p-5"
                    onClick={() => setActiveTopic(null)}
                    role="presentation"
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeTopic.title}
                        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-[#FBF9F6] shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center gap-3 border-b border-[#EDE8F0] bg-white px-5 py-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A]">
                                <activeTopic.icon size={22} />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-[11px] font-bold text-[#9A89B0]">{activeTopic.category}</p>
                                <h3 className="mt-1 text-sm font-extrabold leading-6">{activeTopic.title}</h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setActiveTopic(null)}
                                aria-label="بستن"
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A] hover:bg-[#E5DDEC]"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="overflow-y-auto p-5 sm:p-7">
                            <p className="mb-5 text-sm leading-8 text-[#77717E]">
                                {activeTopic.summary}
                            </p>
                            <div className="mb-4 flex items-center gap-2">
                                <span className="h-5 w-1 rounded-full bg-[#9EB7A5]" />
                                <h4 className="text-sm font-extrabold">نکات مهم مراقبتی</h4>
                            </div>
                            <div className="space-y-3">
                                {activeTopic.points.map((point, index) => (
                                    <div key={index} className="flex items-start gap-3 rounded-xl bg-white p-4">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF1EB] text-[#66856D]">
                                            <Check size={14} strokeWidth={3} />
                                        </span>
                                        <p className="text-sm leading-7 text-[#514B58]">{point}</p>
                                    </div>
                                ))}
                            </div>
                            {activeTopic.warning && (
                                <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#F2E3CE] bg-[#FFF9F0] p-4">
                                    <CircleAlert size={19} className="mt-1 shrink-0 text-[#B58B53]" />
                                    <p className="text-sm leading-7 text-[#896A43]">{activeTopic.warning}</p>
                                </div>
                            )}
                            <p className="mt-5 rounded-xl bg-[#F0ECF5] p-4 text-xs leading-7 text-[#766889]">
                                این معلومات برای آگاهی عمومی است و جایگزین معاینه و مشوره داکتر یا قابله نمی‌شود.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Daily self-care */}
            <section id="daily-checklist" className="bg-white px-5 py-14 sm:px-8">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
                    <div>
                        <span className="text-xs font-bold text-[#9987B0]">مراقبت روزانه</span>
                        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">امروز از خودت مراقبت کن</h2>
                        <p className="mt-4 text-sm leading-8 text-[#89828F]">
                            مراقبت از خود را به کارهای کوچک روزانه تبدیل کن. هر مورد را پس از انجام علامت بزن.
                        </p>
                        <div className="mt-7 rounded-2xl bg-[#F0ECF5] p-5">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-bold">پیشرفت امروز</span>
                                <span className="text-xl font-extrabold text-[#62527A]">{progress}٪</span>
                            </div>
                            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white">
                                <div className="h-full rounded-full bg-[#9EB7A5] transition-all" style={{ width: `${progress}%` }} />
                            </div>
                            <p className="mt-3 text-xs text-[#89828F]">
                                {completedTasks.length} مورد از {dailyTasks.length} مورد انجام شده است.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#EDE8F0] p-5 sm:p-7">
                        <div className="mb-5 flex items-center justify-between">
                            <h3 className="font-extrabold">فهرست مراقبت من</h3>
                            <ClipboardCheck size={22} className="text-[#8D7AA8]" />
                        </div>
                        <div className="space-y-2.5">
                            {dailyTasks.map((task) => {
                                const checked = completedTasks.includes(task);
                                return (
                                    <button
                                        key={task}
                                        type="button"
                                        onClick={() => toggleTask(task)}
                                        className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-right transition ${checked ? "border-[#C9D9CB] bg-[#F3F8F3]" : "border-[#EEEAF2] hover:bg-[#FBF9FC]"
                                            }`}
                                    >
                                        <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${checked ? "border-[#829F88] bg-[#9EB7A5] text-white" : "border-[#D8D1DF]"
                                            }`}>
                                            {checked && <Check size={13} />}
                                        </span>
                                        <span className={`text-sm ${checked ? "text-[#829087] line-through" : "text-[#514B58]"}`}>
                                            {task}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                        <button
                            type="button"
                            onClick={() => setCompletedTasks([])}
                            className="mt-5 text-xs font-bold text-[#8D7AA8] hover:text-[#62527A]"
                        >
                            آغاز دوباره چک‌لیست
                        </button>
                    </div>
                </div>
            </section>

            {/* Danger signs */}
            <section id="danger" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-14 sm:px-8">
                <div className="overflow-hidden rounded-2xl border border-[#F0D8D5] bg-white">
                    <div className="flex items-center gap-4 bg-[#FFF3F1] p-6 sm:p-8">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#C46D65]">
                            <CircleAlert size={25} />
                        </div>
                        <div>
                            <h2 className="text-xl font-extrabold text-[#8E4944]">نشانه‌های خطر برای مادر</h2>
                            <p className="mt-2 text-sm leading-7 text-[#966A66]">
                                در صورت مشاهده هر یک از این نشانه‌ها، فوراً کمک طبی دریافت کنید.
                            </p>
                        </div>
                    </div>
                    <div className="grid gap-2.5 p-5 sm:grid-cols-2 sm:p-7">
                        {dangerSigns.map((sign, index) => (
                            <div key={index} className="flex items-start gap-3 rounded-xl bg-[#FFF9F8] p-3.5">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F8E4E1] text-xs font-bold text-[#B45F58]">!</span>
                                <p className="text-sm leading-7 text-[#64565A]">{sign}</p>
                            </div>
                        ))}
                    </div>
                    <p className="mx-5 mb-5 rounded-xl bg-[#FDF0EF] p-4 text-xs leading-7 text-[#8E4944] sm:mx-7 sm:mb-7">
                        مشکلات جدی پس از زایمان ممکن است در روزها یا هفته‌های بعد نیز رخ دهند. در صورت مشاهده نشانه خطر، منتظر معاینه بعدی نمانید.
                    </p>
                </div>
            </section>

            {/* Checkups */}
            <section className="bg-[#F0ECF5] px-5 py-14 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-8">
                        <span className="text-xs font-bold text-[#8D7AA8]">پیگیری سلامت</span>
                        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">معاینات مادر پس از زایمان</h2>
                        <p className="mt-3 max-w-2xl text-sm leading-8 text-[#77717E]">
                            معاینات منظم به بررسی بهبودی بدن، فشار خون، خون‌ریزی، شیردهی و سلامت روان مادر کمک می‌کند.
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        {[
                            { number: "۰۱", title: "روزهای نخست", text: "بررسی خون‌ریزی، فشار خون، درد، زخم زایمان و وضعیت عمومی مادر." },
                            { number: "۰۲", title: "هفته‌های نخست", text: "پیگیری روند بهبودی، تغذیه، شیردهی و وضعیت عاطفی مادر." },
                            { number: "۰۳", title: "معاینه جامع", text: "بررسی سلامت جسمی و روانی، تنظیم خانواده و نیازهای صحی مادر." },
                        ].map((item) => (
                            <div key={item.number} className="rounded-2xl border border-white bg-white p-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-3xl font-extrabold text-[#C9BED7]">{item.number}</span>
                                    <CalendarDays size={21} className="text-[#8D7AA8]" />
                                </div>
                                <h3 className="mt-5 font-extrabold">{item.title}</h3>
                                <p className="mt-3 text-sm leading-8 text-[#77717E]">{item.text}</p>
                            </div>
                        ))}
                    </div>
                    <p className="mt-5 text-center text-xs leading-7 text-[#89828F]">
                        زمان معاینات باید مطابق وضعیت مادر و راهنمای مرکز صحی تنظیم شود.
                    </p>
                </div>
            </section>

            {/* Closing */}
            <section className="px-5 py-14 sm:px-8">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-[#62527A] p-7 text-white sm:p-10 md:flex-row md:items-center">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-[#E5DDED]">
                            <Heart size={18} />
                            پیام مادر
                        </div>
                        <h2 className="text-2xl font-extrabold">تو نیز شایسته مراقبت هستی.</h2>
                        <p className="mt-3 max-w-xl text-sm leading-8 text-white/75">
                            در کنار مراقبت از نوزاد، به صحت، احساسات و نیازهای خود نیز توجه کن.
                            سلامت تو اهمیت دارد.
                        </p>
                    </div>
                    <Link
                        href="/services"
                        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#62527A] transition hover:bg-[#F0ECF5]"
                    >
                        مشاهده خدمات مادر
                        <ChevronLeft size={18} />
                    </Link>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
                <p className="rounded-xl border border-[#EDE8F0] bg-white p-4 text-center text-xs leading-7 text-[#89828F]">
                    این معلومات برای آگاهی و آموزش عمومی است و جایگزین معاینه و مشوره داکتر یا قابله نمی‌شود.
                </p>
            </div>
        </main>
    );
}
