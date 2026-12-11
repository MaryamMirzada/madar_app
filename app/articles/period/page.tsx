
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowUpLeft,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    Clock,
    Droplets,
    Heart,
    HeartPulse,
    Info,
    PlayCircle,
    ShieldAlert,
    Sparkles,
    Waves,
    X,
    Bookmark,
} from "lucide-react";

const topics = [
    {
        number: "01",
        title: "پریود چیست؟",
        description: "با مفهوم قاعدگی و تغییراتی که در بدن اتفاق می‌افتد آشنا شو.",
        icon: Droplets,
        time: "۵ دقیقه مطالعه",
    },
    {
        number: "02",
        title: "چرخه قاعدگی",
        description: "مراحل چرخه ماهوار و زمان تخمک‌گذاری را بشناس.",
        icon: Waves,
        time: "۶ دقیقه مطالعه",
    },
    {
        number: "03",
        title: "علایم دوران پریود",
        description: "با نشانه‌های معمول قبل و هنگام قاعدگی آشنا شو.",
        icon: HeartPulse,
        time: "۴ دقیقه مطالعه",
    },
    {
        number: "04",
        title: "بهداشت دوران پریود",
        description: "روش‌های حفظ پاکیزگی و مراقبت از بدن را یاد بگیر.",
        icon: Sparkles,
        time: "۵ دقیقه مطالعه",
    },
    {
        number: "05",
        title: "تغذیه مناسب",
        description: "در این دوران چه بخوریم و چگونه از بدن مراقبت کنیم؟",
        icon: Heart,
        time: "۵ دقیقه مطالعه",
    },
    {
        number: "06",
        title: "دردهای قاعدگی",
        description: "راه‌های مدیریت درد و زمان مراجعه به داکتر.",
        icon: ShieldAlert,
        time: "۶ دقیقه مطالعه",
    },
    {
        number: "07",
        title: "پریود نامنظم",
        description: "با دلایل احتمالی تغییر در زمان و نظم پریود آشنا شو.",
        icon: CalendarDays,
        time: "۵ دقیقه مطالعه",
    },
    {
        number: "08",
        title: "علایم هشدار",
        description: "چه زمانی خون‌ریزی یا درد نیاز به بررسی صحی دارد؟",
        icon: Info,
        time: "۴ دقیقه مطالعه",
    },
];

const articles = [
    {
        category: "معلومات ابتدایی",
        time: "۵ دقیقه مطالعه",
        title: "پریود چیست و چرا اتفاق می‌افتد؟",
        description:
            "قاعدگی یک روند طبیعی بدن است که در آن پوشش داخلی رحم همراه با خون از بدن خارج می‌شود.",
        topic: 0,
        color: "bg-[#F2EAF7]",
        icon: Droplets,
    },
    {
        category: "چرخه قاعدگی",
        time: "۶ دقیقه مطالعه",
        title: "چرخه قاعدگی چگونه کار می‌کند؟",
        description:
            "از روز اول پریود تا تخمک‌گذاری و آغاز چرخه بعدی، بدن چه تغییراتی را تجربه می‌کند؟",
        topic: 1,
        color: "bg-[#EAF1EB]",
        icon: Waves,
    },
    {
        category: "مراقبت شخصی",
        time: "۴ دقیقه مطالعه",
        title: "چگونه بهداشت دوران پریود را رعایت کنیم؟",
        description:
            "نکات مهم درباره تعویض نوار بهداشتی، شستن دست‌ها و پاکیزگی ناحیه تناسلی.",
        topic: 3,
        color: "bg-[#F8EFE9]",
        icon: Sparkles,
    },
    {
        category: "تغذیه و سلامت",
        time: "۵ دقیقه مطالعه",
        title: "تغذیه مناسب در دوران پریود",
        description:
            "اهمیت آب، غذای متنوع، آهن و مواد غذایی مفید در دوران قاعدگی.",
        topic: 4,
        color: "bg-[#F0EDF7]",
        icon: Heart,
    },
    {
        category: "سلامت زنان",
        time: "۶ دقیقه مطالعه",
        title: "دردهای قاعدگی و راه‌های مدیریت آن",
        description:
            "با روش‌های ساده کاهش ناراحتی و نشانه‌هایی که باید جدی گرفته شوند آشنا شو.",
        topic: 5,
        color: "bg-[#F8EDEF]",
        icon: HeartPulse,
    },
    {
        category: "علایم و هشدارها",
        time: "۵ دقیقه مطالعه",
        title: "پریود نامنظم؛ چه زمانی باید مراجعه کنیم؟",
        description:
            "تغییرات چرخه قاعدگی را بشناس و بدان چه وقت بهتر است از داکتر کمک بگیری.",
        topic: 6,
        color: "bg-[#EAF0F3]",
        icon: CalendarDays,
    },
];

const content = [
    {
        title: "پریود چیست و چرا اتفاق می‌افتد؟",
        intro:
            "پریود یا قاعدگی بخشی طبیعی از چرخه باروری بدن زنان است. شناخت این روند به تو کمک می‌کند تغییرات بدن خود را بهتر درک کنی.",
        sections: [
            {
                title: "قاعدگی چگونه اتفاق می‌افتد؟",
                text:
                    "پریود زمانی اتفاق می‌افتد که پوشش داخلی رحم، در صورت رخ ندادن بارداری، ریزش می‌کند و همراه با خون از طریق واژن خارج می‌شود. این روند بخشی طبیعی از چرخه باروری بدن است و معمولاً از دوران بلوغ آغاز می‌شود.",
            },
            {
                title: "پریود از چه سنی آغاز می‌شود؟",
                text:
                    "قاعدگی معمولاً در دوران بلوغ آغاز می‌شود. سن شروع آن در افراد متفاوت است و تحت تأثیر عوامل مختلفی مانند ژنتیک و وضعیت عمومی بدن قرار دارد.",
            },
            {
                title: "چه مدت ادامه پیدا می‌کند؟",
                text:
                    "مدت خون‌ریزی در افراد متفاوت است. معمولاً قاعدگی چند روز ادامه پیدا می‌کند و مقدار خون‌ریزی نیز می‌تواند از فردی به فرد دیگر متفاوت باشد.",
            },
        ],
    },
    {
        title: "چرخه قاعدگی چگونه کار می‌کند؟",
        intro:
            "چرخه قاعدگی از نخستین روز خون‌ریزی آغاز می‌شود و تا روز پیش از شروع پریود بعدی ادامه دارد.",
        sections: [
            {
                title: "مرحله اول: شروع خون‌ریزی",
                text:
                    "در این مرحله پوشش داخلی رحم ریزش می‌کند و خون از بدن خارج می‌شود. روز اول خون‌ریزی، روز اول چرخه محسوب می‌شود.",
            },
            {
                title: "مرحله دوم: رشد تخمک",
                text:
                    "در این مرحله هورمون‌ها باعث رشد تخمک در تخمدان می‌شوند. هم‌زمان پوشش داخلی رحم دوباره برای احتمال بارداری آماده می‌شود.",
            },
            {
                title: "مرحله سوم: تخمک‌گذاری",
                text:
                    "در این مرحله تخمک از تخمدان آزاد می‌شود. زمان تخمک‌گذاری در همه افراد یکسان نیست و ممکن است از یک چرخه تا چرخه دیگر تغییر کند.",
            },
            {
                title: "طول چرخه قاعدگی",
                text:
                    "چرخه قاعدگی در بزرگ‌سالان معمولاً بین ۲۱ تا ۳۵ روز است؛ اما ممکن است از فردی به فرد دیگر تفاوت داشته باشد.",
            },
        ],
    },
    {
        title: "علایم دوران پریود",
        intro:
            "برخی افراد در روزهای پیش از پریود یا هنگام آن تغییرات جسمی و روحی را تجربه می‌کنند. شدت این نشانه‌ها در افراد متفاوت است.",
        sections: [
            {
                title: "علایم جسمی",
                text:
                    "گرفتگی و درد خفیف شکم، نفخ، سردرد، خستگی، حساسیت سینه‌ها و تغییر اشتها از نشانه‌هایی هستند که ممکن است در این دوران تجربه شوند.",
            },
            {
                title: "تغییرات روحی",
                text:
                    "برخی افراد ممکن است تغییرات خلق‌وخو، حساسیت عاطفی یا احساس خستگی ذهنی را تجربه کنند.",
            },
            {
                title: "چه چیزی مهم است؟",
                text:
                    "تجربه هر فرد متفاوت است. اگر نشانه‌ها شدید هستند یا فعالیت‌های روزمره را مختل می‌کنند، بهتر است با داکتر مشورت کنی.",
            },
        ],
    },
    {
        title: "بهداشت دوران پریود",
        intro:
            "رعایت بهداشت در این دوران به راحتی و سلامت بدن کمک می‌کند.",
        sections: [
            {
                title: "تعویض نوار بهداشتی",
                text:
                    "نوار بهداشتی را به‌طور منظم و متناسب با میزان خون‌ریزی تعویض کن. از محصولات بهداشتی تمیز و مناسب استفاده کن.",
            },
            {
                title: "شستن دست‌ها",
                text:
                    "دست‌ها را پیش و پس از تعویض محصولات بهداشتی بشوی تا احتمال انتقال میکروب‌ها کاهش یابد.",
            },
            {
                title: "پاکیزگی بدن",
                text:
                    "قسمت بیرونی ناحیه تناسلی را با آب پاک نگه دار. از شست‌وشوی داخل واژن و استفاده از مواد معطر در این ناحیه خودداری کن.",
            },
            {
                title: "لباس مناسب",
                text:
                    "لباس زیر تمیز و قابل تنفس بپوش و در صورت نیاز آن را به‌طور منظم تعویض کن.",
            },
        ],
    },
    {
        title: "تغذیه مناسب در دوران پریود",
        intro:
            "تغذیه متعادل و نوشیدن آب کافی در دوران قاعدگی اهمیت دارد.",
        sections: [
            {
                title: "مواد غذایی دارای آهن",
                text:
                    "غذاهای دارای آهن مانند گوشت، لوبیا، عدس و سبزیجات برگ‌سبز می‌توانند بخشی از یک رژیم غذایی متعادل باشند.",
            },
            {
                title: "ویتامین C",
                text:
                    "ترکیب منابع گیاهی آهن با مواد غذایی دارای ویتامین C مانند مرکبات می‌تواند به جذب بهتر آهن کمک کند.",
            },
            {
                title: "آب کافی",
                text:
                    "در طول روز آب کافی بنوش. داشتن غذای متنوع شامل میوه، سبزیجات، پروتئین و غلات نیز اهمیت دارد.",
            },
        ],
    },
    {
        title: "دردهای قاعدگی و راه‌های مدیریت آن",
        intro:
            "گرفتگی عضلات پایین شکم در زمان پریود برای برخی افراد اتفاق می‌افتد.",
        sections: [
            {
                title: "چرا درد اتفاق می‌افتد؟",
                text:
                    "در دوران قاعدگی رحم منقبض می‌شود تا پوشش داخلی خود را خارج کند. این انقباض‌ها می‌توانند باعث گرفتگی و درد پایین شکم شوند.",
            },
            {
                title: "روش‌های ساده مراقبت",
                text:
                    "استفاده از کمپرس گرم، استراحت کافی و فعالیت بدنی سبک ممکن است به کاهش ناراحتی کمک کند.",
            },
            {
                title: "چه زمانی به داکتر مراجعه کنیم؟",
                text:
                    "اگر درد شدید است، به‌طور مداوم ادامه دارد یا فعالیت‌های روزمره را مختل می‌کند، برای بررسی علت به داکتر مراجعه کن.",
            },
        ],
    },
    {
        title: "پریود نامنظم؛ چه زمانی باید مراجعه کنیم؟",
        intro:
            "زمان پریود ممکن است به دلایل گوناگون تغییر کند. شناخت تغییرات چرخه اهمیت دارد.",
        sections: [
            {
                title: "دلایل احتمالی",
                text:
                    "تغییرات هورمونی، استرس، تغییر وزن، برخی مشکلات صحی و دوران نوجوانی می‌توانند بر نظم چرخه قاعدگی تأثیر بگذارند.",
            },
            {
                title: "چگونه چرخه خود را دنبال کنیم؟",
                text:
                    "تاریخ شروع و پایان پریود، میزان خون‌ریزی و نشانه‌های جسمی خود را یادداشت کن. این اطلاعات هنگام مراجعه به داکتر مفید هستند.",
            },
            {
                title: "چه زمانی کمک بگیریم؟",
                text:
                    "اگر تغییرات چرخه ادامه‌دار است، خون‌ریزی غیرمعمول داری یا پریودت برای مدتی قطع شده است، بهتر است با داکتر مشورت کنی.",
            },
        ],
    },
    {
        title: "چه زمانی باید به داکتر مراجعه کنیم؟",
        intro:
            "بعضی نشانه‌ها نیاز به بررسی صحی دارند. توجه به این علایم به مراقبت بهتر از سلامت کمک می‌کند.",
        sections: [
            {
                title: "نشانه‌های هشدار",
                text:
                    "خون‌ریزی بسیار شدید یا طولانی‌تر از معمول، درد شدید که فعالیت‌های روزانه را مختل می‌کند و خون‌ریزی بین دو دوره پریود از مواردی هستند که باید بررسی شوند.",
            },
            {
                title: "قطع غیرمنتظره پریود",
                text:
                    "اگر پریود به‌طور غیرمنتظره قطع شده است، به‌ویژه در صورت احتمال بارداری، برای بررسی با داکتر مشورت کن.",
            },
            {
                title: "چه زمانی کمک فوری لازم است؟",
                text:
                    "اگر خون‌ریزی با غش، ضعف شدید یا سرگیجه شدید همراه است، فوراً به خدمات صحی مراجعه کن.",
            },
        ],
    },
];

const faqs = [
    {
        question: "آیا پریود یک روند طبیعی است؟",
        answer:
            "بلی. قاعدگی یک روند طبیعی بدن است که معمولاً در سن بلوغ آغاز می‌شود و در سال‌های باروری تکرار می‌گردد.",
    },
    {
        question: "چرخه قاعدگی چند روز طول می‌کشد؟",
        answer:
            "چرخه قاعدگی در بزرگ‌سالان معمولاً بین ۲۱ تا ۳۵ روز است. طول چرخه می‌تواند از فردی به فرد دیگر متفاوت باشد.",
    },
    {
        question: "آیا درد هنگام پریود طبیعی است؟",
        answer:
            "گرفتگی خفیف تا متوسط در برخی افراد معمول است؛ اما درد شدید، مداوم یا دردی که فعالیت‌های روزمره را مختل کند باید توسط داکتر بررسی شود.",
    },
    {
        question: "در دوران پریود چگونه پاکیزگی را حفظ کنیم؟",
        answer:
            "دست‌ها را قبل و بعد از تعویض نوار بهداشتی بشویید، محصولات بهداشتی را به‌طور منظم تعویض کنید و قسمت بیرونی ناحیه تناسلی را با آب پاک نگه دارید.",
    },
];

export default function PeriodPage() {
    const [selectedTopic, setSelectedTopic] = useState<number | null>(null);

    useEffect(() => {
        if (selectedTopic === null) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSelectedTopic(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedTopic]);

    const openTopic = (index: number) => {
        setSelectedTopic(index);
    };

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] text-[#302B36]"
        >
            {/* Modern Hero Header */}
            <section className="relative overflow-hidden bg-[#FBF9F6] px-5 py-16 sm:px-8 lg:py-13">
                <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#AFA0C8]/15 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">

                    {/* Breadcrumb */}
                    <div className="mb-12 flex items-center gap-2 text-xs text-[#817A87]">
                        <Link href="/" className="transition hover:text-[#62527A]">
                            خانه
                        </Link>
                        <span>/</span>
                        <Link href="/articles" className="transition hover:text-[#62527A]">
                            کتابخانه صحی
                        </Link>
                        <span>/</span>
                        <span className="font-semibold text-[#62527A]">
                            صحت قاعدگی
                        </span>
                    </div>

                    <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

                        {/* Main Text */}
                        <div className="max-w-2xl">

                            <div className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#62527A]">
                                <span className="h-2 w-2 rounded-full bg-[#9EB7A5]" />
                                آموزش سلامت بانوان
                            </div>

                            <h1 className="text-4xl font-bold leading-[1.7] tracking-tight text-[#302B36] sm:text-5xl lg:text-[58px]">
                                شناخت چرخه بدن،
                                <span className="block text-[#62527A]">
                                    آغاز مراقبت از خود
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-sm leading-9 text-[#716B78] sm:text-base">
                                قاعدگی بخشی طبیعی از سلامت زنان است. با شناخت چرخه ماهوار،
                                تغییرات بدن و روش‌های مراقبت، آگاهانه‌تر از سلامت جسمی
                                و روانی خود محافظت کن.
                            </p>

                            <div className="mt-9 flex flex-wrap items-center gap-4">
                                <a
                                    href="#topics"
                                    className="inline-flex items-center gap-3 rounded-xl bg-[#62527A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#514264]"
                                >
                                    مطالعه موضوعات
                                    <ArrowLeft size={17} />
                                </a>

                                <span className="text-xs text-[#817A87]">
                                    آگاهی بیشتر، مراقبت بهتر
                                </span>
                            </div>
                        </div>

                        {/* Minimal Visual */}
                        <div className="relative mx-auto flex w-full max-w-sm items-center justify-center">

                            <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-[#AFA0C8]/30 bg-[#AFA0C8]/10 sm:h-80 sm:w-80">

                                <div className="absolute inset-5 rounded-full border border-[#9EB7A5]/50" />

                                <div className="absolute inset-12 rounded-full border border-dashed border-[#62527A]/30" />

                                <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white shadow-lg shadow-[#62527A]/10">
                                    <HeartPulse size={38} className="text-[#62527A]" />
                                    <span className="mt-3 text-sm font-bold text-[#302B36]">
                                        سلامت بانوان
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

            {/* Intro Notice */}
            <section className="px-4 sm:px-8">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 rounded-3xl border border-[#D9E5DA] bg-[#EEF4EE] p-6 sm:flex-row sm:items-center sm:p-7">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#9EB7A5]/30 text-[#496B55]">
                        <Info size={23} />
                    </div>

                    <div>
                        <h2 className="font-bold text-[#405B48]">
                            یک نکته مهم درباره پریود
                        </h2>
                        <p className="mt-2 text-sm leading-8 text-[#637568]">
                            قاعدگی یک روند طبیعی بدن است. تجربه هر فرد می‌تواند متفاوت
                            باشد؛ بنابراین شناخت تغییرات بدن و توجه به نشانه‌های غیرمعمول
                            اهمیت دارد.
                        </p>
                    </div>
                </div>
            </section>

            {/* Educational Topics */}
            <section className="px-4 py-16 sm:px-8 lg:py-24">
                <div className="mx-auto max-w-5xl">

                    {/* Article Header */}
                    <div className="mb-12 text-center">
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#AFA0C8]/20 px-4 py-2 text-sm font-medium text-[#62527A]">
                            <HeartPulse size={16} />
                            راهنمای سلامت بانوان
                        </span>

                        <h2 className="mb-5 text-3xl font-bold leading-relaxed text-[#302B36] sm:text-4xl">
                            هر آنچه باید درباره سلامت قاعدگی بدانید
                        </h2>

                        <p className="mx-auto max-w-2xl text-base leading-8 text-gray-500">
                            شناخت بدن، آگاهی از تغییرات ماهانه و مراقبت درست از سلامت قاعدگی،
                            به هر زن کمک می‌کند تا با اطمینان و آرامش بیشتری از سلامت خود مراقبت کند.
                        </p>
                    </div>

                    {/* Article Content */}
                    <article className="space-y-12 rounded-[2rem] border border-[#AFA0C8]/20 bg-white p-6 shadow-sm sm:p-10">

                        {/* Introduction */}
                        <div>
                            <h3 className="mb-4 text-xl font-bold text-[#62527A]">
                                قاعدگی چیست و چرا اتفاق می‌افتد؟
                            </h3>

                            <p className="text-[15px] leading-9 text-gray-600">
                                قاعدگی یک روند طبیعی در بدن زنان است که معمولاً از دوران بلوغ آغاز
                                می‌شود. در هر چرخه، بدن برای احتمال بارداری آماده می‌شود. در صورتی
                                که بارداری اتفاق نیفتد، پوشش داخلی رحم ریزش کرده و به شکل خون‌ریزی
                                از بدن خارج می‌شود. این روند بخشی طبیعی از سلامت دستگاه تولیدمثل است.
                            </p>
                        </div>

                        <div className="h-px bg-[#AFA0C8]/20" />

                        {/* Cycle */}
                        <div>
                            <h3 className="mb-4 text-xl font-bold text-[#62527A]">
                                چرخه قاعدگی چگونه کار می‌کند؟
                            </h3>

                            <p className="mb-6 text-[15px] leading-9 text-gray-600">
                                چرخه قاعدگی از اولین روز خون‌ریزی آغاز می‌شود و تا روز پیش از
                                شروع قاعدگی بعدی ادامه دارد. طول این چرخه در افراد مختلف متفاوت است.
                                برای بسیاری از زنان بزرگسال، چرخه‌ای بین ۲۱ تا ۳۵ روز طبیعی محسوب
                                می‌شود.
                            </p>

                            <div className="grid gap-4 sm:grid-cols-2">

                                {[
                                    {
                                        number: "01",
                                        title: "مرحله قاعدگی",
                                        description:
                                            "در این مرحله پوشش داخلی رحم ریزش می‌کند و خون‌ریزی قاعدگی اتفاق می‌افتد."
                                    },
                                    {
                                        number: "02",
                                        title: "مرحله فولیکولی",
                                        description:
                                            "بدن برای آزادسازی تخمک آماده می‌شود و پوشش داخلی رحم دوباره رشد می‌کند."
                                    },
                                    {
                                        number: "03",
                                        title: "مرحله تخمک‌گذاری",
                                        description:
                                            "تخمک از تخمدان آزاد می‌شود. این مرحله معمولاً در میانه چرخه اتفاق می‌افتد."
                                    },
                                    {
                                        number: "04",
                                        title: "مرحله لوتئال",
                                        description:
                                            "بدن برای احتمال بارداری آماده می‌شود و در صورت رخ ندادن آن، چرخه دوباره آغاز می‌شود."
                                    }
                                ].map((item) => (
                                    <div
                                        key={item.number}
                                        className="rounded-2xl bg-[#FBF9F6] p-5"
                                    >
                                        <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#62527A] text-sm font-bold text-white">
                                            {item.number}
                                        </span>

                                        <h4 className="mb-2 font-bold text-[#302B36]">
                                            {item.title}
                                        </h4>

                                        <p className="text-sm leading-7 text-gray-500">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="h-px bg-[#AFA0C8]/20" />

                        {/* Hormones */}
                        <div>
                            <h3 className="mb-4 text-xl font-bold text-[#62527A]">
                                نقش هورمون‌ها در قاعدگی
                            </h3>

                            <p className="text-[15px] leading-9 text-gray-600">
                                هورمون‌هایی مانند استروژن و پروژسترون در تنظیم چرخه قاعدگی نقش مهمی
                                دارند. تغییر سطح این هورمون‌ها می‌تواند بر انرژی، خواب، اشتها،
                                خلق‌وخو و وضعیت جسمی تأثیر بگذارد. به همین دلیل ممکن است بعضی زنان
                                پیش از شروع قاعدگی احساس خستگی، حساسیت عاطفی یا تغییرات خلقی داشته باشند.
                            </p>
                        </div>

                        <div className="h-px bg-[#AFA0C8]/20" />

                        {/* Hygiene */}
                        <div>
                            <h3 className="mb-4 text-xl font-bold text-[#62527A]">
                                رعایت بهداشت در دوران قاعدگی
                            </h3>

                            <p className="mb-5 text-[15px] leading-9 text-gray-600">
                                رعایت بهداشت فردی در دوران قاعدگی برای جلوگیری از تحریک پوست،
                                بوی نامطبوع و ناراحتی اهمیت دارد. استفاده از محصولات بهداشتی مناسب
                                و تعویض منظم آن‌ها می‌تواند به حفظ راحتی و سلامت کمک کند.
                            </p>

                            <ul className="space-y-3 text-[15px] leading-8 text-gray-600">
                                {[
                                    "نوار بهداشتی را به‌صورت منظم و متناسب با میزان خون‌ریزی تعویض کنید.",
                                    "دست‌های خود را قبل و بعد از تعویض محصولات بهداشتی بشویید.",
                                    "ناحیه تناسلی خارجی را با آب تمیز کنید و از مواد معطر و شوینده‌های قوی پرهیز نمایید.",
                                    "لباس زیر تمیز، خشک و راحت استفاده کنید.",
                                    "محصولات بهداشتی را در جای خشک و تمیز نگهداری کنید."
                                ].map((item, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <CheckCircle2
                                            size={19}
                                            className="mt-1 shrink-0 text-[#9EB7A5]"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="h-px bg-[#AFA0C8]/20" />

                        {/* Nutrition */}
                        <div>
                            <h3 className="mb-4 text-xl font-bold text-[#62527A]">
                                تغذیه مناسب در دوران قاعدگی
                            </h3>

                            <p className="mb-5 text-[15px] leading-9 text-gray-600">
                                تغذیه متعادل می‌تواند به حفظ انرژی بدن و تأمین مواد مغذی مورد نیاز
                                کمک کند. در دوران قاعدگی بهتر است به مصرف غذاهای متنوع و نوشیدن آب
                                کافی توجه داشته باشید.
                            </p>

                            <div className="grid gap-4 sm:grid-cols-3">
                                {[
                                    {
                                        title: "مواد غذایی آهن‌دار",
                                        description: "مانند گوشت، عدس، لوبیا و سبزیجات برگ‌سبز."
                                    },
                                    {
                                        title: "میوه و سبزیجات",
                                        description: "برای دریافت ویتامین‌ها، مواد معدنی و فیبر."
                                    },
                                    {
                                        title: "آب کافی",
                                        description: "برای حفظ آب بدن و کمک به عملکرد طبیعی آن."
                                    }
                                ].map((item) => (
                                    <div
                                        key={item.title}
                                        className="rounded-2xl border border-[#AFA0C8]/20 p-5"
                                    >
                                        <h4 className="mb-2 font-bold text-[#62527A]">
                                            {item.title}
                                        </h4>
                                        <p className="text-sm leading-7 text-gray-500">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="h-px bg-[#AFA0C8]/20" />

                        {/* Pain */}
                        <div>
                            <h3 className="mb-4 text-xl font-bold text-[#62527A]">
                                چرا در دوران قاعدگی درد احساس می‌شود؟
                            </h3>

                            <p className="text-[15px] leading-9 text-gray-600">
                                دردهای قاعدگی معمولاً به دلیل انقباض عضلات رحم ایجاد می‌شوند.
                                این درد ممکن است در قسمت پایین شکم، کمر یا ران‌ها احساس شود.
                                استراحت، استفاده از کمپرس گرم و فعالیت بدنی سبک ممکن است به کاهش
                                ناراحتی کمک کند. اگر درد شدید است یا زندگی روزمره را مختل می‌کند،
                                بهتر است با داکتر یا متخصص صحی مشورت کنید.
                            </p>
                        </div>

                        <div className="h-px bg-[#AFA0C8]/20" />

                        {/* Mental Health */}
                        <div>
                            <h3 className="mb-4 text-xl font-bold text-[#62527A]">
                                سلامت روان و تغییرات خلق‌وخو
                            </h3>

                            <p className="text-[15px] leading-9 text-gray-600">
                                تغییرات هورمونی در طول چرخه می‌تواند بر احساسات و وضعیت روانی
                                تأثیر بگذارد. احساس حساسیت، خستگی، تحریک‌پذیری یا تغییر خلق‌وخو
                                ممکن است پیش از قاعدگی رخ دهد. خواب کافی، فعالیت بدنی منظم،
                                تغذیه مناسب و صحبت با افراد مورد اعتماد می‌تواند مفید باشد.
                            </p>
                        </div>

                        <div className="h-px bg-[#AFA0C8]/20" />

                        {/* Warning Signs */}
                        <div className="rounded-2xl border border-red-100 bg-red-50/60 p-6">
                            <div className="mb-4 flex items-center gap-3">
                                <ShieldAlert className="text-red-500" size={24} />
                                <h3 className="text-lg font-bold text-red-700">
                                    چه زمانی باید به داکتر مراجعه کنیم؟
                                </h3>
                            </div>

                            <p className="mb-4 text-sm leading-8 text-gray-600">
                                بعضی تغییرات قاعدگی نیاز به بررسی صحی دارند. در صورت مشاهده موارد
                                زیر بهتر است با متخصص صحی مشورت کنید:
                            </p>

                            <ul className="space-y-3 text-sm leading-7 text-gray-600">
                                {[
                                    "خون‌ریزی بسیار شدید یا طولانی‌تر از حد معمول",
                                    "درد شدید و غیرقابل تحمل",
                                    "خون‌ریزی در فاصله بین دو قاعدگی",
                                    "قطع غیرمنتظره قاعدگی، به‌ویژه در صورت احتمال بارداری",
                                    "سرگیجه، ضعف شدید یا علایم غیرمعمول همراه با خون‌ریزی"
                                ].map((item, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-red-400" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Final Note */}
                        <div className="rounded-2xl bg-[#62527A]/5 p-6 text-center">
                            <Heart className="mx-auto mb-3 text-[#62527A]" size={27} />

                            <h3 className="mb-2 font-bold text-[#302B36]">
                                آگاهی، نخستین قدم برای مراقبت از خود است
                            </h3>

                            <p className="text-sm leading-8 text-gray-500">
                                چرخه قاعدگی هر فرد می‌تواند متفاوت باشد. شناخت الگوی طبیعی بدن
                                و توجه به تغییرات آن، به شما کمک می‌کند تا آگاهانه‌تر از سلامت
                                خود مراقبت کنید.
                            </p>
                        </div>

                    </article>
                </div>
            </section>

            {/* Articles */}
            <section className="bg-white px-4 py-20 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10">
                        <span className="text-sm font-bold text-[#8C7AA6]">
                            MADAR ARTICLES
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                            بیشتر درباره پریود بخوان
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-[#817A87]">
                            مطالب آموزشی کوتاه و کاربردی برای شناخت بهتر سلامت قاعدگی.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {articles.map((article) => {
                            const Icon = article.icon;

                            return (
                                <button
                                    type="button"
                                    key={article.title}
                                    onClick={() => openTopic(article.topic)}
                                    className="group overflow-hidden rounded-3xl border border-[#EEE8EF] bg-[#FBF9F6] text-right transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#62527A]/5 focus:outline-none focus:ring-2 focus:ring-[#AFA0C8]"
                                >
                                    <div className={`relative flex h-40 items-center justify-center ${article.color}`}>
                                        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/80 bg-white/60 text-[#62527A]">
                                            <Icon size={35} />
                                        </div>

                                        <span className="absolute right-5 top-5 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#62527A]">
                                            {article.category}
                                        </span>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center gap-2 text-xs text-[#958C9A]">
                                            <Clock size={14} />
                                            {article.time}
                                        </div>

                                        <h3 className="mt-4 text-lg font-extrabold leading-8 transition group-hover:text-[#62527A]">
                                            {article.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-[#817A87]">
                                            {article.description}
                                        </p>

                                        <div className="mt-6 flex items-center justify-between border-t border-[#EAE4EC] pt-4 text-sm font-bold text-[#62527A]">
                                            مطالعه مطلب
                                            <ArrowUpLeft size={18} />
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Videos */}
            <section id="videos" className="bg-[#F0EBF5] px-4 py-20 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10">
                        <span className="text-sm font-bold text-[#62527A]">
                            VIDEO LEARNING
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                            ویدیوهای آموزشی پریود
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-[#817A87]">
                            برای درک بهتر موضوع، ویدیوهای آموزشی زیر را تماشا کن.
                        </p>
                    </div>

                    <div className="grid gap-7 lg:grid-cols-2">

                        <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-lg shadow-[#62527A]/5">
                            <div className="aspect-video bg-[#302B36]">
                                <iframe
                                    className="h-full w-full"
                                    src="https://www.youtube.com/embed/sYxB5qcjs-c"
                                    title="آموزش قاعدگی به زبان دری"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            </div>

                            <div className="p-6">
                                <span className="rounded-full bg-[#EAE3F0] px-3 py-1.5 text-xs font-bold text-[#62527A]">
                                    زبان دری
                                </span>

                                <h3 className="mt-4 text-lg font-extrabold">
                                    آشنایی با دوران قاعدگی
                                </h3>

                                <p className="mt-2 text-sm leading-7 text-[#817A87]">
                                    ویدیوی آموزشی درباره قاعدگی، از مجموعه منابع چندزبانه
                                    مرکز سلامت زنان مهاجر.
                                </p>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-lg shadow-[#62527A]/5">
                            <div className="aspect-video bg-[#302B36]">
                                <iframe
                                    className="h-full w-full"
                                    src="https://www.youtube.com/embed/mXGLlVcHlFY"
                                    title="آموزش قاعدگی به زبان فارسی"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            </div>

                            <div className="p-6">
                                <span className="rounded-full bg-[#EAE3F0] px-3 py-1.5 text-xs font-bold text-[#62527A]">
                                    زبان فارسی
                                </span>

                                <h3 className="mt-4 text-lg font-extrabold">
                                    عادت ماهانه و مراقبت از بدن
                                </h3>

                                <p className="mt-2 text-sm leading-7 text-[#817A87]">
                                    ویدیوی آموزشی درباره طبیعی‌بودن قاعدگی و مراقبت از خود
                                    در این دوران.
                                </p>
                            </div>
                        </div>
                    </div>

                    <p className="mt-6 text-xs leading-7 text-[#817A87]">
                        ویدیوها از منابع آموزشی بیرونی هستند. در صورت بازنشدن ویدیو،
                        ممکن است محدودیت دسترسی یا تنظیمات پخش یوتیوب مانع نمایش آن شود.
                    </p>
                </div>
            </section>

            {/* FAQ */}
            <section className="px-4 py-20 sm:px-8">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">

                    <div>
                        <span className="text-sm font-bold text-[#8C7AA6]">
                            FREQUENTLY ASKED QUESTIONS
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold leading-[1.5]">
                            سوالاتی که ممکن است
                            <span className="block text-[#62527A]">
                                برایت پیش بیاید
                            </span>
                        </h2>

                        <p className="mt-4 text-sm leading-8 text-[#817A87]">
                            پاسخ‌های کوتاه به پرسش‌های رایج درباره قاعدگی و مراقبت
                            از سلامت بدن.
                        </p>

                        <div className="mt-7 flex items-center gap-3 rounded-2xl bg-[#F0EBF5] p-4 text-sm text-[#62527A]">
                            <BookOpen size={21} />
                            <span>آگاهی صحی، حق هر زن است.</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq) => (
                            <details
                                key={faq.question}
                                className="group rounded-2xl border border-[#EEE8EF] bg-white p-5 open:border-[#C9BBD7] open:bg-[#FDFBFE]"
                            >
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                                    <span className="text-sm leading-7">
                                        {faq.question}
                                    </span>

                                    <span className="text-xl text-[#62527A] transition group-open:rotate-45">
                                        +
                                    </span>
                                </summary>

                                <p className="pt-4 text-sm leading-8 text-[#817A87]">
                                    {faq.answer}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* Closing CTA */}

            <section className="px-4 pb-20 sm:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#AFA0C8]/25 bg-[#FBF9F6] px-6 py-12 sm:px-12 sm:py-16">

                    <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#AFA0C8]/15 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

                    <div className="relative mx-auto max-w-2xl text-center">

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#62527A] shadow-sm">
                            <Heart size={25} />
                        </div>

                        <h2 className="mt-6 text-2xl font-bold leading-relaxed text-[#302B36] sm:text-3xl">
                            سلامت تو، ارزشمند است
                        </h2>

                        <p className="mx-auto mt-4 max-w-lg text-sm leading-8 text-[#77717D] sm:text-base">
                            با آگاهی از بدن خود، تغییرات آن را بهتر بشناس و برای مراقبت از
                            سلامت جسمی و روانی‌ات قدم‌های آگاهانه بردار.
                        </p>

                        <div className="mt-8 flex justify-center">
                            <Link
                                href="/articles"
                                className="group inline-flex items-center gap-3 rounded-xl bg-[#62527A] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#514264]"
                            >
                                بازگشت به کتابخانه صحی
                                <ArrowLeft size={17} className="transition-transform duration-300 group-hover:-translate-x-1" />
                            </Link>
                        </div>

                        <div className="mx-auto mt-9 h-px max-w-24 bg-[#AFA0C8]/50" />

                        <p className="mt-5 text-xs font-medium tracking-wide text-[#938B99]">
                            مادر؛ همراه آگاهی و سلامت بانوان
                        </p>

                    </div>
                </div>
            </section>


            {/* Disclaimer */}
            <div className="border-t border-[#EAE4EC] px-4 py-6 text-center">
                <p className="mx-auto max-w-4xl text-xs leading-7 text-[#958C9A]">
                    مطالب این صفحه برای آگاهی و آموزش عمومی تهیه شده‌اند و جایگزین
                    معاینه، تشخیص یا مشوره اختصاصی داکتر نیستند.
                </p>
            </div>

            {/* Reading Modal */}
            {selectedTopic !== null && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#302B36]/60 p-3 backdrop-blur-sm sm:p-6"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setSelectedTopic(null);
                        }
                    }}
                    role="presentation"
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="reading-modal-title"
                        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border border-white/70 bg-[#FBF9F6] shadow-2xl shadow-black/20 animate-in fade-in zoom-in-95 duration-200"
                    >

                        {/* Modal Header */}
                        <div className="relative shrink-0 overflow-hidden bg-[#62527A] px-6 py-7 text-white sm:px-9 sm:py-9">

                            <div className="pointer-events-none absolute -left-12 -top-16 h-48 w-48 rounded-full border border-white/10" />

                            <div className="relative flex items-start justify-between gap-4">

                                <div>
                                    <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white/90">
                                        <BookOpen size={14} />
                                        آموزش صحت MADAR
                                    </div>

                                    <h2
                                        id="reading-modal-title"
                                        className="mt-5 text-2xl font-extrabold leading-relaxed sm:text-3xl"
                                    >
                                        {content[selectedTopic].title}
                                    </h2>

                                    <div className="mt-4 flex items-center gap-2 text-xs text-white/75">
                                        <Clock size={14} />
                                        {topics[selectedTopic].time}
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedTopic(null)}
                                    aria-label="بستن پنجره"
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition hover:bg-white/25"
                                >
                                    <X size={21} />
                                </button>
                            </div>
                        </div>

                        {/* Modal Body */}
                        <div className="overflow-y-auto px-6 py-7 sm:px-9 sm:py-9">

                            <div className="rounded-2xl border border-[#E5DCEA] bg-[#F1ECF5] p-5">
                                <div className="flex items-center gap-2 text-sm font-bold text-[#62527A]">
                                    <Sparkles size={17} />
                                    مقدمه
                                </div>

                                <p className="mt-3 text-sm leading-9 text-[#625A69]">
                                    {content[selectedTopic].intro}
                                </p>
                            </div>

                            <div className="mt-8 space-y-8">
                                {content[selectedTopic].sections.map((section, index) => (
                                    <article key={section.title}>
                                        <div className="flex items-start gap-3">

                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAE3F0] text-sm font-bold text-[#62527A]">
                                                {index + 1}
                                            </span>

                                            <div className="min-w-0 flex-1">
                                                <h3 className="text-lg font-extrabold leading-8 text-[#302B36]">
                                                    {section.title}
                                                </h3>

                                                <p className="mt-3 text-sm leading-9 text-[#716B78]">
                                                    {section.text}
                                                </p>
                                            </div>
                                        </div>

                                        {index !== content[selectedTopic].sections.length - 1 && (
                                            <div className="mt-7 border-b border-[#ECE5EF]" />
                                        )}
                                    </article>
                                ))}
                            </div>

                            {/* Educational Notice */}
                            <div className="mt-9 flex items-start gap-3 rounded-2xl border border-[#D9E5DA] bg-[#EEF4EE] p-5">
                                <Info size={20} className="mt-1 shrink-0 text-[#54735B]" />

                                <p className="text-xs leading-8 text-[#637568]">
                                    این مطلب برای آگاهی و آموزش عمومی است. در صورت داشتن
                                    علایم غیرمعمول یا نگرانی درباره سلامت خود، با داکتر
                                    یا مرکز صحی مشورت کن.
                                </p>
                            </div>

                        </div>

                        {/* Modal Footer */}
                        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#EAE4EC] bg-white px-5 py-4 sm:px-8">

                            <span className="text-xs font-medium text-[#958C9A]">
                                موضوع {topics[selectedTopic].number} از ۰۸
                            </span>

                            <button
                                type="button"
                                onClick={() => setSelectedTopic(null)}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#514264]"
                            >
                                بستن مطالعه
                                <X size={16} />
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </main>
    );
}
