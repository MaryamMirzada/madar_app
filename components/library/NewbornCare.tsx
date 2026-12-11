
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
    Baby,
    Bath,
    Check,
    ChevronDown,
    ChevronLeft,
    CircleAlert,
    ClipboardCheck,
    Droplets,
    Heart,
    HeartPulse,
    Moon,
    Search,
    ShieldCheck,
    Thermometer,
    CalendarDays,
    Play,
    X,
    Sparkles,
    Stethoscope,
    HandHeart,
    Sun,
    Milk,
    Footprints,
    type LucideIcon,
} from "lucide-react";

type Topic = {
    id: string;
    title: string;
    category: string;
    summary: string;
    icon: LucideIcon;
    points: string[];
    warning?: string;
};

type Video = {
    id: string;
    title: string;
    description: string;
    category: string;
    duration: string;
};

const topics: Topic[] = [
    {
        id: "first-days",
        title: "مراقبت در روزهای نخست تولد",
        category: "مراقبت روزانه",
        summary: "نکات مهم برای نگهداری و مراقبت از نوزاد در روزهای اول زندگی.",
        icon: Baby,
        points: [
            "نوزاد را در محیط پاک، گرم و آرام نگهداری کنید.",
            "تماس پوست به پوست مادر و نوزاد به گرم ماندن نوزاد و آغاز شیردهی کمک می‌کند.",
            "دست‌ها را پیش از لمس نوزاد بشویید.",
            "بند ناف را پاک و خشک نگه دارید و آن را نکشید.",
            "برای معاینات نخست نوزاد به قابله یا داکتر مراجعه کنید.",
        ],
    },
    {
        id: "breastfeeding",
        title: "شیردهی و تغذیه نوزاد",
        category: "تغذیه",
        summary: "آغاز شیردهی، شیر مادر و نشانه‌های دریافت شیر کافی.",
        icon: Milk,
        points: [
            "در صورت امکان، شیردهی را در ساعت نخست پس از تولد آغاز کنید.",
            "در شش ماه نخست، شیر مادر غذای اصلی و کافی برای بیشتر نوزادان است.",
            "نوزاد را مطابق نیازش شیر بدهید.",
            "هنگام شیردهی، دهان نوزاد باید بخش بزرگی از هاله سینه را بگیرد.",
            "اگر مادر مشکل در شیردهی دارد، از قابله یا مشاور شیردهی کمک بگیرد.",
        ],
        warning: "برای نوزاد زیر شش ماه، آب، چای یا غذای دیگر را بدون مشوره داکتر آغاز نکنید.",
    },
    {
        id: "cord-care",
        title: "مراقبت از بند ناف",
        category: "بهداشت",
        summary: "چگونه بند ناف نوزاد را پاک، خشک و بدون آسیب نگه داریم.",
        icon: ShieldCheck,
        points: [
            "پیش از مراقبت از بند ناف، دست‌های خود را با آب و صابون بشویید.",
            "بند ناف را پاک و خشک نگه دارید.",
            "پوشک را طوری ببندید که روی بند ناف را نپوشاند.",
            "بند ناف را نکشید و برای جدا شدن آن عجله نکنید.",
            "بدون دستور داکتر روغن، پودر یا مواد خانگی روی بند ناف نزنید.",
        ],
        warning: "سرخی منتشرشونده، چرک، بوی بد، خون‌ریزی دوام‌دار یا تب نیازمند بررسی فوری طبی است.",
    },
    {
        id: "bathing",
        title: "حمام کردن نوزاد",
        category: "بهداشت",
        summary: "حمام امن و آرام برای نوزاد با رعایت نکات ایمنی.",
        icon: Bath,
        points: [
            "حمام نخست را مطابق راهنمای مرکز صحی به تأخیر بیندازید.",
            "برای حمام از آب ولرم استفاده کنید.",
            "هرگز نوزاد را حتی برای چند ثانیه تنها در آب رها نکنید.",
            "از صابون و شامپوی ملایم مخصوص نوزاد استفاده کنید.",
            "پس از حمام، بدن نوزاد را به‌آرامی خشک کرده و گرم نگه دارید.",
        ],
    },
    {
        id: "diaper",
        title: "تعویض پوشک و پاک‌کاری",
        category: "بهداشت",
        summary: "پاک نگه‌داشتن پوست نوزاد و جلوگیری از حساسیت.",
        icon: Droplets,
        points: [
            "پوشک را به‌صورت منظم بررسی و در صورت خیس یا کثیف شدن تعویض کنید.",
            "پوست نوزاد را با آب پاک یا دستمال مناسب و بدون عطر تمیز کنید.",
            "هنگام پاک‌کاری، پوست را به‌آرامی خشک نمایید.",
            "اگر پوست سرخ یا حساس شده است، مدتی اجازه دهید در معرض هوا بماند.",
            "پس از تعویض پوشک، دست‌های خود را بشویید.",
        ],
    },
    {
        id: "sleep",
        title: "خواب امن نوزاد",
        category: "مراقبت روزانه",
        summary: "ایجاد محیط خواب امن برای کاهش خطر خفگی و آسیب.",
        icon: Moon,
        points: [
            "نوزاد را برای هر بار خواب به پشت بخوابانید.",
            "از تشک صاف، محکم و مخصوص نوزاد استفاده کنید.",
            "بالش، لحاف سنگین و اسباب‌بازی نرم را از محل خواب دور نگه دارید.",
            "بهتر است نوزاد در اتاق والدین، اما در بستر جداگانه و امن بخوابد.",
            "از گرم کردن بیش از حد نوزاد خودداری کنید.",
        ],
        warning: "نوزاد را روی چوکی، مبل یا بستر نرم برای خواب رها نکنید.",
    },
    {
        id: "temperature",
        title: "گرم نگه‌داشتن بدن نوزاد",
        category: "مراقبت روزانه",
        summary: "محافظت از نوزاد در برابر سردی و گرمی بیش از حد.",
        icon: Thermometer,
        points: [
            "لباس نوزاد را متناسب با دمای اتاق انتخاب کنید.",
            "در هوای سرد، بدن نوزاد را به شکل مناسب گرم نگه دارید.",
            "از پیچاندن بیش از حد نوزاد خودداری کنید.",
            "برای بررسی تب، از ترمومتر مناسب استفاده کنید.",
            "اگر نوزاد غیرعادی سرد، بی‌حال یا بسیار گرم است، وضعیت او را جدی بگیرید.",
        ],
        warning: "دمای ۳۸ درجه سانتی‌گراد یا بیشتر در نوزاد زیر سه ماه، نیازمند بررسی فوری طبی است.",
    },
    {
        id: "skin",
        title: "مراقبت از پوست نوزاد",
        category: "بهداشت",
        summary: "مراقبت ساده و ایمن از پوست حساس نوزاد.",
        icon: HandHeart,
        points: [
            "پوست نوزاد را با آب ولرم و مواد پاک‌کننده ملایم تمیز کنید.",
            "از عطر و مواد قوی برای پوست نوزاد استفاده نکنید.",
            "لباس نرم و پاک برای نوزاد انتخاب کنید.",
            "چین‌های پوست را پس از شست‌وشو به‌آرامی خشک نمایید.",
            "در صورت ایجاد دانه، زخم یا التهاب دوام‌دار با داکتر مشوره کنید.",
        ],
    },
    {
        id: "jaundice",
        title: "زردی نوزاد",
        category: "نشانه‌های مهم",
        summary: "شناخت زردی و اهمیت بررسی به‌موقع آن.",
        icon: Sun,
        points: [
            "زردی ممکن است در پوست یا سفیدی چشم نوزاد دیده شود.",
            "زردی را در نور طبیعی بررسی کنید.",
            "در صورت مشاهده زردی، نوزاد باید توسط کارمند صحی بررسی شود.",
            "شیردهی منظم را ادامه دهید، مگر این‌که داکتر دستور دیگری داده باشد.",
            "برای تشخیص شدت زردی، ممکن است اندازه‌گیری بیلی‌روبین لازم باشد.",
        ],
        warning: "زردی در ۲۴ ساعت نخست تولد یا زردی همراه با بی‌حالی نیازمند بررسی فوری است.",
    },
    {
        id: "crying",
        title: "گریه و آرام‌کردن نوزاد",
        category: "رشد نوزاد",
        summary: "شناخت نیازهای نوزاد و آرام‌کردن او با روش‌های امن.",
        icon: Heart,
        points: [
            "گریه می‌تواند نشانه گرسنگی، خستگی یا نیاز به آرامش باشد.",
            "نوزاد را به‌آرامی در آغوش بگیرید.",
            "پوشک، لباس و دمای بدن او را بررسی کنید.",
            "هرگز نوزاد را تکان شدید ندهید.",
            "اگر گریه غیرمعمول و دوام‌دار است، کمک طبی بگیرید.",
        ],
        warning: "تکان دادن شدید نوزاد می‌تواند آسیب جدی به مغز او وارد کند.",
    },
    {
        id: "development",
        title: "رشد و ارتباط با نوزاد",
        category: "رشد نوزاد",
        summary: "کمک به رشد عاطفی، حسی و جسمی نوزاد از روزهای نخست.",
        icon: Footprints,
        points: [
            "با نوزاد صحبت کنید و برایش آواز آرام بخوانید.",
            "هنگام بیداری و زیر نظارت مستقیم، زمان کوتاه روی شکم قرار گرفتن را آغاز کنید.",
            "به صداها و حرکات نوزاد پاسخ دهید.",
            "برای معاینات رشد و بررسی وزن، به مرکز صحی مراجعه کنید.",
            "رشد هر نوزاد ممکن است با نوزاد دیگر تفاوت داشته باشد.",
        ],
    },
    {
        id: "vaccination",
        title: "واکسین‌های نوزاد",
        category: "معاینات",
        summary: "اهمیت واکسین و پیروی از برنامه واکسیناسیون.",
        icon: ShieldCheck,
        points: [
            "واکسین‌ها از نوزاد در برابر بیماری‌های خطرناک محافظت می‌کنند.",
            "پس از تولد، کارت واکسین نوزاد را دریافت و نگهداری کنید.",
            "واکسین‌ها را مطابق برنامه ملی واکسیناسیون افغانستان دریافت کنید.",
            "تاریخ واکسین‌های بعدی را یادداشت نمایید.",
            "اگر یک نوبت واکسین از دست رفت، با مرکز صحی مشوره کنید.",
        ],
    },
    {
        id: "checkups",
        title: "معاینات منظم نوزاد",
        category: "معاینات",
        summary: "بررسی وزن، تغذیه، رشد و وضعیت عمومی نوزاد.",
        icon: Stethoscope,
        points: [
            "نوزاد باید پس از تولد و در روزهای نخست توسط کارمند صحی بررسی شود.",
            "وزن، تغذیه، تنفس و وضعیت عمومی نوزاد بررسی گردد.",
            "برای معاینات بعدی مطابق توصیه مرکز صحی مراجعه کنید.",
            "کارت صحی و واکسین نوزاد را در هر مراجعه همراه داشته باشید.",
            "در صورت نگرانی درباره تغذیه یا رشد، منتظر معاینه بعدی نمانید.",
        ],
    },
    {
        id: "mother-care",
        title: "مراقبت از مادر پس از تولد",
        category: "مراقبت ویژه",
        summary: "سلامتی مادر بخشی مهم از مراقبت درست از نوزاد است.",
        icon: HeartPulse,
        points: [
            "مادر پس از زایمان به استراحت، غذای مناسب و حمایت خانواده نیاز دارد.",
            "شیردهی ممکن است در آغاز به کمک و تمرین نیاز داشته باشد.",
            "مادر باید برای معاینات پس از زایمان مراجعه کند.",
            "در صورت تب، خون‌ریزی شدید یا درد غیرعادی، کمک طبی دریافت کند.",
            "خانواده می‌تواند با تقسیم کارهای خانه از مادر حمایت نماید.",
        ],
    },
];

const categories = [
    "همه",
    "مراقبت روزانه",
    "بهداشت",
    "تغذیه",
    "معاینات",
    "رشد نوزاد",
    "مراقبت ویژه",
    "نشانه‌های مهم",
];

const dailyTasks = [
    "بررسی تغذیه و شیر خوردن نوزاد",
    "بررسی پوشک و پاک نگه‌داشتن پوست",
    "بررسی دمای بدن و گرم نگه‌داشتن مناسب نوزاد",
    "پاک و خشک نگه‌داشتن بند ناف",
    "خواباندن نوزاد به پشت در محل خواب امن",
    "برقراری تماس و صحبت آرام با نوزاد",
];

const dangerSigns = [
    "مشکل در تنفس، نفس‌نفس زدن یا کبود شدن لب‌ها",
    "شیر نخوردن یا ناتوانی در مکیدن شیر",
    "بی‌حالی شدید یا بیدار نشدن نوزاد",
    "تشنج یا حرکات غیرعادی بدن",
    "تب ۳۸ درجه سانتی‌گراد یا بیشتر در نوزاد زیر سه ماه",
    "بدن بسیار سرد یا دمای پایین غیرعادی",
    "زردی در ۲۴ ساعت نخست تولد یا زردی همراه با بی‌حالی",
    "استفراغ سبزرنگ یا نشانه‌های کم‌آبی شدید",
];

const videos: Video[] = [
    {
        id: "5xUY7SlGxfM",
        title: "مراقبت درست از بند ناف",
        description: "آموزش پاک و خشک نگه‌داشتن بند ناف و جلوگیری از عفونت.",
        category: "بهداشت نوزاد",
        duration: "آموزش بهداشتی",
    },
    {
        id: "aYOtQY-I4QE",
        title: "اصول ایمنی و بهداشت نوزاد",
        description: "آشنایی با خواب امن، حمام، مراقبت از بند ناف و پاک‌کاری نوزاد.",
        category: "مراقبت روزانه",
        duration: "آموزش عمومی",
    },
];

export default function NewbornCare() {
    const [selectedCategory, setSelectedCategory] = useState("همه");
    const [search, setSearch] = useState("");
    const [openTopic, setOpenTopic] = useState<string | null>(topics[0].id);
    const [completedTasks, setCompletedTasks] = useState<string[]>([]);
    const [activeVideo, setActiveVideo] = useState<Video | null>(null);

    const filteredTopics = useMemo(() => {
        return topics.filter((topic) => {
            const matchesCategory =
                selectedCategory === "همه" || topic.category === selectedCategory;

            const query = search.trim().toLowerCase();
            const matchesSearch =
                !query ||
                topic.title.toLowerCase().includes(query) ||
                topic.summary.toLowerCase().includes(query) ||
                topic.points.some((point) => point.toLowerCase().includes(query));

            return matchesCategory && matchesSearch;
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
            {/* Hero */}
            <section className="relative overflow-hidden bg-gradient-to-bl from-[#62527A] via-[#62527A] to-[#81739A]">
                <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-28 right-10 h-72 w-72 rounded-full bg-[#AFA0C8]/30 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-24">
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white">
                            <Sparkles size={16} />
                            راهنمای مادر برای مراقبت از نوزاد
                        </div>

                        <h1 className="max-w-2xl text-3xl font-extrabold leading-[1.7] text-white sm:text-4xl md:text-5xl">
                            مراقبت از نوزاد؛
                            <span className="block text-[#E8E0F0]">
                                آغاز یک زندگی سالم
                            </span>
                        </h1>

                        <p className="mt-5 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
                            از تغذیه و خواب امن تا بهداشت، واکسین و شناخت نشانه‌های خطر؛
                            معلومات ساده و کاربردی برای مراقبت بهتر از نوزاد دلبندتان.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="#topics"
                                className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-[#62527A] transition hover:-translate-y-1 hover:bg-[#F3EFF7]"
                            >
                                مطالعه موضوعات
                                <ChevronLeft size={18} />
                            </a>
                            <a
                                href="#daily-checklist"
                                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                            >
                                چک‌لیست روزانه
                                <ClipboardCheck size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="mx-auto w-full max-w-sm">
                        <div className="relative rounded-[2rem] border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-sm">
                            <div className="flex aspect-square flex-col items-center justify-center rounded-[1.5rem] bg-[#FBF9F6] p-8 text-center">
                                <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#EDE7F3] text-[#62527A]">
                                    <Baby size={54} strokeWidth={1.5} />
                                </div>
                                <p className="text-xl font-extrabold text-[#302B36]">
                                    هر روز، یک مراقبت بهتر
                                </p>
                                <p className="mt-3 text-sm leading-7 text-[#716B78]">
                                    آگاهی امروز، سلامتی فردای نوزاد
                                </p>
                                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#62527A]">
                                    <Heart size={17} />
                                    همراه مادر از روز نخست
                                </div>
                            </div>
                            <div className="absolute -bottom-4 -left-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9EB7A5] text-white shadow-lg">
                                <HeartPulse size={27} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="mx-auto grid max-w-7xl gap-4 px-5 py-10 sm:grid-cols-3 sm:px-8">
                {[
                    {
                        icon: ShieldCheck,
                        title: "مراقبت امن",
                        text: "روش‌های ساده برای نگهداری ایمن از نوزاد",
                    },
                    {
                        icon: Milk,
                        title: "تغذیه سالم",
                        text: "آشنایی با شیردهی و نیازهای غذایی نوزاد",
                    },
                    {
                        icon: Stethoscope,
                        title: "پیگیری صحت",
                        text: "اهمیت معاینات و واکسین‌های به‌موقع",
                    },
                ].map((item) => {
                    const ItemIcon = item.icon;
                    return (
                        <div
                            key={item.title}
                            className="rounded-3xl border border-[#EDE8F0] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
                                <ItemIcon size={24} />
                            </div>
                            <h2 className="font-bold">{item.title}</h2>
                            <p className="mt-2 text-sm leading-7 text-[#77717E]">
                                {item.text}
                            </p>
                        </div>
                    );
                })}
            </section>

            {/* Topics */}
            <section id="topics" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-12 sm:px-8">
                <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div>
                        <span className="text-sm font-bold text-[#8D7AA8]">
                            کتاب‌خانه مراقبت نوزاد
                        </span>
                        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                            موضوعات آموزشی
                        </h2>
                        <p className="mt-3 text-sm leading-7 text-[#77717E]">
                            موضوع مورد نیازت را انتخاب کن و معلومات آن را مطالعه کن.
                        </p>
                    </div>

                    <div className="relative w-full md:max-w-xs">
                        <Search
                            size={19}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#958BA0]"
                        />
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="جست‌وجوی موضوع..."
                            className="w-full rounded-2xl border border-[#E7E1EB] bg-white py-3.5 pr-11 pl-4 text-sm outline-none transition placeholder:text-[#A59EAA] focus:border-[#AFA0C8] focus:ring-4 focus:ring-[#AFA0C8]/15"
                        />
                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                aria-label="پاک کردن جست‌وجو"
                                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#958BA0] hover:bg-[#F0ECF5]"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                </div>

                <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setSelectedCategory(category)}
                            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${selectedCategory === category
                                    ? "bg-[#62527A] text-white shadow-md shadow-[#62527A]/15"
                                    : "border border-[#E7E1EB] bg-white text-[#716B78] hover:border-[#AFA0C8] hover:text-[#62527A]"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    {filteredTopics.map((topic, index) => {
                        const TopicIcon = topic.icon;
                        const isOpen = openTopic === topic.id;

                        return (
                            <article
                                key={topic.id}
                                className={`overflow-hidden rounded-3xl border bg-white transition ${isOpen
                                        ? "border-[#AFA0C8] shadow-lg shadow-[#62527A]/5"
                                        : "border-[#EDE8F0] hover:border-[#D4C9E0]"
                                    }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenTopic(isOpen ? null : topic.id)}
                                    aria-expanded={isOpen}
                                    className="flex w-full items-center gap-4 p-5 text-right sm:p-6"
                                >
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
                                        <TopicIcon size={24} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="mb-1 flex flex-wrap items-center gap-2">
                                            <span className="text-xs font-bold text-[#9A89B0]">
                                                موضوع {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <span className="rounded-full bg-[#F4F1F6] px-2.5 py-1 text-[11px] font-semibold text-[#766889]">
                                                {topic.category}
                                            </span>
                                        </div>
                                        <h3 className="font-bold leading-7 text-[#302B36]">
                                            {topic.title}
                                        </h3>
                                        <p className="mt-1 line-clamp-2 text-xs leading-6 text-[#89828F]">
                                            {topic.summary}
                                        </p>
                                    </div>

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F5F8] text-[#766889]">
                                        <ChevronDown
                                            size={19}
                                            className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                                        />
                                    </div>
                                </button>

                                {isOpen && (
                                    <div className="border-t border-[#F0ECF3] px-5 pb-6 pt-5 sm:px-6">
                                        <p className="mb-4 text-sm leading-7 text-[#716B78]">
                                            {topic.summary}
                                        </p>

                                        <ul className="space-y-3">
                                            {topic.points.map((point, pointIndex) => (
                                                <li
                                                    key={pointIndex}
                                                    className="flex items-start gap-3 text-sm leading-7 text-[#514B58]"
                                                >
                                                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF1EB] text-[#66856D]">
                                                        <Check size={13} strokeWidth={3} />
                                                    </span>
                                                    <span>{point}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        {topic.warning && (
                                            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#F2E3CE] bg-[#FFF9F0] p-4 text-sm leading-7 text-[#896A43]">
                                                <CircleAlert size={19} className="mt-1 shrink-0" />
                                                <p>{topic.warning}</p>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>

                {filteredTopics.length === 0 && (
                    <div className="rounded-3xl border border-dashed border-[#D9D0E2] bg-white px-5 py-14 text-center">
                        <Search size={34} className="mx-auto text-[#AFA0C8]" />
                        <h3 className="mt-4 font-bold">موضوعی پیدا نشد</h3>
                        <p className="mt-2 text-sm text-[#89828F]">
                            واژه دیگری جست‌وجو کن یا دسته‌بندی را تغییر بده.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setSelectedCategory("همه");
                            }}
                            className="mt-5 rounded-xl bg-[#62527A] px-5 py-2.5 text-sm font-bold text-white"
                        >
                            نمایش همه موضوعات
                        </button>
                    </div>
                )}
            </section>

            {/* Daily checklist */}
            <section
                id="daily-checklist"
                className="scroll-mt-8 bg-[#F0ECF5] px-5 py-14 sm:px-8"
            >
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
                    <div>
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#62527A] shadow-sm">
                            <ClipboardCheck size={28} />
                        </div>
                        <span className="text-sm font-bold text-[#8D7AA8]">
                            همراه روزانه مادر
                        </span>
                        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                            چک‌لیست مراقبت روزانه
                        </h2>
                        <p className="mt-4 text-sm leading-8 text-[#77717E]">
                            موارد مهم مراقبت از نوزاد را بررسی کن. با انجام هر مورد، آن را
                            علامت بزن تا پیشرفت روزانه‌ات نمایش داده شود.
                        </p>

                        <div className="mt-7 rounded-3xl bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-bold">پیشرفت امروز</span>
                                <span className="text-xl font-extrabold text-[#62527A]">
                                    {progress}٪
                                </span>
                            </div>
                            <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#EEEAF2]">
                                <div
                                    className="h-full rounded-full bg-[#9EB7A5] transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <p className="mt-3 text-xs text-[#89828F]">
                                {completedTasks.length} مورد از {dailyTasks.length} مورد انجام شده است.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-[2rem] bg-white p-5 shadow-sm sm:p-8">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h3 className="font-extrabold">کارهای امروز</h3>
                                <p className="mt-1 text-xs text-[#89828F]">
                                    پس از انجام هر مورد، آن را علامت بزن.
                                </p>
                            </div>
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
                                <Sun size={22} />
                            </div>
                        </div>

                        <div className="space-y-3">
                            {dailyTasks.map((task) => {
                                const checked = completedTasks.includes(task);
                                return (
                                    <button
                                        key={task}
                                        type="button"
                                        onClick={() => toggleTask(task)}
                                        className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-right transition ${checked
                                                ? "border-[#C9D9CB] bg-[#F3F8F3]"
                                                : "border-[#EEEAF2] bg-white hover:border-[#CFC3DB]"
                                            }`}
                                    >
                                        <span
                                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border ${checked
                                                    ? "border-[#829F88] bg-[#9EB7A5] text-white"
                                                    : "border-[#D8D1DF] bg-white text-transparent"
                                                }`}
                                        >
                                            <Check size={15} strokeWidth={3} />
                                        </span>
                                        <span
                                            className={`text-sm leading-7 ${checked
                                                    ? "text-[#829087] line-through"
                                                    : "text-[#514B58]"
                                                }`}
                                        >
                                            {task}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            type="button"
                            onClick={() => setCompletedTasks([])}
                            className="mt-5 text-xs font-semibold text-[#8D7AA8] transition hover:text-[#62527A]"
                        >
                            پاک کردن علامت‌ها و آغاز دوباره
                        </button>
                    </div>
                </div>
            </section>

            {/* Danger signs */}
            <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
                <div className="overflow-hidden rounded-[2rem] border border-[#F0D8D5] bg-white">
                    <div className="flex flex-col gap-4 bg-[#FFF3F1] p-6 sm:flex-row sm:items-center sm:p-8">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#C46D65]">
                            <CircleAlert size={29} />
                        </div>
                        <div>
                            <h2 className="text-xl font-extrabold text-[#8E4944] sm:text-2xl">
                                نشانه‌های خطر در نوزاد
                            </h2>
                            <p className="mt-2 text-sm leading-7 text-[#966A66]">
                                در صورت مشاهده هر یک از موارد زیر، فوراً به نزدیک‌ترین مرکز
                                صحی یا شفاخانه مراجعه کنید.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-3 p-6 sm:grid-cols-2 sm:p-8">
                        {dangerSigns.map((sign, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 rounded-2xl bg-[#FFF9F8] p-4"
                            >
                                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F8E4E1] text-xs font-bold text-[#B45F58]">
                                    !
                                </span>
                                <p className="text-sm leading-7 text-[#64565A]">{sign}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mx-6 mb-6 flex items-start gap-3 rounded-2xl bg-[#FDF0EF] p-4 sm:mx-8 sm:mb-8">
                        <HeartPulse size={20} className="mt-1 shrink-0 text-[#B45F58]" />
                        <p className="text-sm leading-7 text-[#8E4944]">
                            در وضعیت اضطراری، منتظر بهتر شدن خودبه‌خودی نوزاد نمانید و برای
                            دریافت کمک طبی اقدام کنید.
                        </p>
                    </div>
                </div>
            </section>

            {/* Checkup schedule */}
            <section className="bg-white px-5 py-14 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto mb-9 max-w-2xl text-center">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
                            <CalendarDays size={27} />
                        </div>
                        <span className="text-sm font-bold text-[#8D7AA8]">
                            پیگیری سلامت نوزاد
                        </span>
                        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                            معاینات پس از تولد
                        </h2>
                        <p className="mt-3 text-sm leading-8 text-[#77717E]">
                            معاینات منظم کمک می‌کند وضعیت تغذیه، وزن، رشد و سلامت نوزاد
                            بررسی شود. زمان دقیق مراجعه را از مرکز صحی دریافت کنید.
                        </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                        {[
                            {
                                number: "۰۱",
                                title: "روزهای نخست",
                                text: "بررسی تنفس، تغذیه، دمای بدن، زردی و بند ناف نوزاد.",
                            },
                            {
                                number: "۰۲",
                                title: "هفته‌های نخست",
                                text: "پیگیری وزن، شیردهی، وضعیت عمومی و نگرانی‌های مادر.",
                            },
                            {
                                number: "۰۳",
                                title: "ماه‌های بعد",
                                text: "پیگیری رشد، واکسین‌ها و معاینات مطابق برنامه مرکز صحی.",
                            },
                        ].map((item) => (
                            <div
                                key={item.number}
                                className="rounded-3xl border border-[#EDE8F0] bg-[#FBF9F6] p-6"
                            >
                                <span className="text-3xl font-extrabold text-[#C9BED7]">
                                    {item.number}
                                </span>
                                <h3 className="mt-4 font-extrabold">{item.title}</h3>
                                <p className="mt-3 text-sm leading-8 text-[#77717E]">
                                    {item.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video library */}
            <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="text-sm font-bold text-[#8D7AA8]">
                            یادگیری بیشتر
                        </span>
                        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                            آموزش‌های ویدیویی
                        </h2>
                        <p className="mt-3 text-sm leading-7 text-[#77717E]">
                            ویدیوهای آموزشی عمومی و مناسب برای آشنایی با مراقبت از نوزاد.
                        </p>
                    </div>
                    <Play size={35} className="text-[#AFA0C8]" />
                </div>

                <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {videos.map((video) => (
                        <button
                            key={video.id}
                            type="button"
                            onClick={() => setActiveVideo(video)}
                            className="group overflow-hidden rounded-3xl border border-[#EDE8F0] bg-white text-right transition hover:-translate-y-1 hover:border-[#C9BED7] hover:shadow-xl"
                        >
                            <div
                                className="relative aspect-video overflow-hidden bg-[#302B36] bg-cover bg-center"
                                style={{
                                    backgroundImage: `url(https://img.youtube.com/vi/${video.id}/hqdefault.jpg)`,
                                }}
                            >
                                <div className="absolute inset-0 bg-[#302B36]/30 transition group-hover:bg-[#302B36]/45" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/90 text-[#62527A] shadow-xl transition group-hover:scale-110 group-hover:bg-[#62527A] group-hover:text-white">
                                        <Play size={27} fill="currentColor" />
                                    </span>
                                </div>
                                <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
                                    {video.category}
                                </span>
                            </div>

                            <div className="p-5">
                                <h3 className="font-extrabold text-[#302B36]">
                                    {video.title}
                                </h3>
                                <p className="mt-2 min-h-12 text-sm leading-7 text-[#89828F]">
                                    {video.description}
                                </p>
                                <div className="mt-4 flex items-center justify-between">
                                    <span className="text-xs text-[#9A8DA8]">
                                        {video.duration}
                                    </span>
                                    <span className="flex items-center gap-2 text-sm font-bold text-[#76638F]">
                                        تماشای ویدیو
                                        <ChevronLeft size={17} />
                                    </span>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            {/* Small video modal */}
            {activeVideo && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#211C29]/80 p-3 backdrop-blur-sm sm:p-5"
                    onClick={() => setActiveVideo(null)}
                    role="presentation"
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeVideo.title}
                        className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#FBF9F6] shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-3 border-b border-[#EDE8F0] px-4 py-3 sm:px-5">
                            <div className="min-w-0">
                                <h3 className="truncate text-sm font-extrabold text-[#302B36] sm:text-base">
                                    {activeVideo.title}
                                </h3>
                                <p className="mt-1 text-[11px] text-[#89828F]">
                                    آموزش مراقبت از نوزاد
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setActiveVideo(null)}
                                aria-label="بستن ویدیو"
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A] transition hover:bg-[#62527A] hover:text-white"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <div className="bg-black px-2 py-2 sm:px-4 sm:py-3">
                            <div className="mx-auto aspect-video w-full max-w-2xl overflow-hidden rounded-xl">
                                <iframe
                                    key={activeVideo.id}
                                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                                    title={activeVideo.title}
                                    className="h-full w-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                            <p className="text-xs leading-6 text-[#716B78] sm:text-sm">
                                {activeVideo.description}
                            </p>
                            <span className="w-fit shrink-0 rounded-full bg-[#F0ECF5] px-3 py-1.5 text-[10px] font-semibold text-[#76638F]">
                                {activeVideo.category}
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer CTA */}
            <section className="px-5 pb-16 sm:px-8">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-[#62527A] p-7 text-white sm:p-10 md:flex-row md:items-center">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-[#E5DDED]">
                            <Heart size={18} />
                            همراه مادر
                        </div>
                        <h2 className="text-2xl font-extrabold">
                            آگاهی، نخستین گام مراقبت است.
                        </h2>
                        <p className="mt-3 max-w-xl text-sm leading-8 text-white/75">
                            برای دسترسی به دیگر بخش‌های آموزشی و خدمات صحی مادر و کودک،
                            به صفحه خدمات مادر مراجعه کن.
                        </p>
                    </div>
                    <Link
                        href="/services"
                        className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-[#62527A] transition hover:bg-[#F0ECF5]"
                    >
                        مشاهده خدمات مادر
                        <ChevronLeft size={18} />
                    </Link>
                </div>
            </section>

            {/* Disclaimer */}
            <div className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
                <p className="rounded-2xl border border-[#EDE8F0] bg-white p-4 text-center text-xs leading-7 text-[#89828F]">
                    این معلومات برای آگاهی و آموزش عمومی است و جایگزین معاینه و مشوره
                    داکتر یا قابله نمی‌شود. در صورت نگرانی درباره سلامت نوزاد، به مرکز
                    صحی مراجعه کنید.
                </p>
            </div>
        </main>
    );
}
