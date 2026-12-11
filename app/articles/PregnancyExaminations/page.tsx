
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    HeartPulse,
    ArrowLeft,
    ArrowRight,
    Baby,
    CalendarDays,
    Stethoscope,
    ClipboardCheck,
    Microscope,
    Syringe,
    Activity,
    ShieldCheck,
    CheckCircle2,
    AlertTriangle,
    Info,
    Droplets,
    Scan,
    Heart,
    BookOpen,
    Play,
    X,
    ChevronDown,
    Video,
    TestTube,
    Eye,
    Scale,
    Thermometer,
    Hospital,
    Clock,
    FileText,
} from "lucide-react";

const examinationGroups = [
    {
        id: "first",
        number: "01",
        title: "معاینات نخستین مراجعه",
        period: "در اولین مراجعه، ترجیحاً سه‌ماهه اول",
        description:
            "در نخستین مراجعه، داکتر یا قابله وضعیت عمومی مادر، سابقه صحی و عوامل خطر احتمالی را بررسی می‌کند.",
        icon: Stethoscope,
        exams: [
            {
                title: "بررسی سابقه صحی مادر",
                purpose:
                    "بررسی بیماری‌های قبلی، بارداری‌های گذشته، سقط، جراحی، حساسیت‌ها، داروهای مصرفی و سابقه خانوادگی.",
                type: "معاینه اولیه",
            },
            {
                title: "اندازه‌گیری فشار خون",
                purpose:
                    "برای شناسایی فشار خون بالا و داشتن مقدار پایه جهت مقایسه در مراجعات بعدی.",
                type: "روتین",
            },
            {
                title: "اندازه‌گیری وزن و قد",
                purpose:
                    "برای محاسبه شاخص توده بدنی (BMI) و ارزیابی وضعیت تغذیه‌ای مادر.",
                type: "روتین",
            },
            {
                title: "معاینه عمومی بدن",
                purpose:
                    "بررسی وضعیت عمومی، رنگ‌پریدگی، تورم، وضعیت قلب و سایر موارد بر اساس نیاز مادر.",
                type: "بر اساس نیاز",
            },
            {
                title: "بررسی سن بارداری",
                purpose:
                    "تعیین سن تقریبی بارداری و تاریخ احتمالی زایمان بر اساس تاریخ آخرین قاعدگی و در صورت نیاز سونوگرافی.",
                type: "روتین",
            },
        ],
    },
    {
        id: "blood",
        number: "02",
        title: "آزمایش‌های خون",
        period: "معمولاً در نخستین مراجعه و در زمان‌های بعدی",
        description:
            "آزمایش خون به شناسایی کم‌خونی، گروه خونی و بعضی عفونت‌هایی کمک می‌کند که ممکن است بر سلامت مادر و نوزاد تأثیر بگذارند.",
        icon: TestTube,
        exams: [
            {
                title: "شمارش کامل خون (CBC)",
                purpose:
                    "بررسی هموگلوبین، گلبول‌های سفید و پلاکت‌ها؛ به‌ویژه برای شناسایی کم‌خونی.",
                type: "معمولاً روتین",
            },
            {
                title: "گروه خونی و Rh",
                purpose:
                    "مشخص‌کردن گروه خونی مادر و مثبت یا منفی بودن Rh برای برنامه‌ریزی مراقبت‌های لازم.",
                type: "روتین",
            },
            {
                title: "بررسی آنتی‌بادی‌های خون",
                purpose:
                    "در صورت نیاز برای شناسایی آنتی‌بادی‌هایی که ممکن است با گلبول‌های سرخ جنین واکنش داشته باشند.",
                type: "بر اساس وضعیت Rh",
            },
            {
                title: "آزمایش HIV",
                purpose:
                    "شناسایی زودهنگام عفونت HIV تا در صورت مثبت بودن نتیجه، مراقبت و درمان مناسب برای کاهش انتقال به نوزاد فراهم شود.",
                type: "غربالگری توصیه‌شده",
            },
            {
                title: "آزمایش سیفلیس",
                purpose:
                    "شناسایی عفونت سیفلیس و فراهم‌کردن فرصت درمان به‌موقع برای محافظت از مادر و جنین.",
                type: "غربالگری توصیه‌شده",
            },
            {
                title: "آزمایش هپاتیت B",
                purpose:
                    "شناسایی عفونت هپاتیت B برای برنامه‌ریزی مراقبت و محافظت از نوزاد پس از تولد.",
                type: "غربالگری توصیه‌شده",
            },
            {
                title: "آزمایش هپاتیت C",
                purpose:
                    "در بعضی راهنماها برای تمام زنان باردار و در برخی برنامه‌ها بر اساس عوامل خطر توصیه می‌شود.",
                type: "بر اساس راهنمای محل",
            },
            {
                title: "آزمایش قند خون",
                purpose:
                    "برای بررسی دیابت بارداری؛ معمولاً آزمایش تحمل گلوکز در هفته‌های ۲۴ تا ۲۸ انجام می‌شود.",
                type: "معمولاً هفته ۲۴ تا ۲۸",
            },
            {
                title: "آزمایش تیروئید (TSH)",
                purpose:
                    "برای بررسی عملکرد تیروئید، در صورت وجود علایم، سابقه بیماری یا عوامل خطر.",
                type: "بر اساس نیاز",
            },
            {
                title: "آزمایش‌های تکمیلی آهن و فریتین",
                purpose:
                    "در صورت شک به کمبود آهن یا کم‌خونی، برای بررسی ذخیره آهن بدن انجام می‌شود.",
                type: "بر اساس نیاز",
            },
        ],
    },
    {
        id: "urine",
        number: "03",
        title: "آزمایش‌های ادرار",
        period: "در نخستین مراجعه و در صورت نیاز در ادامه بارداری",
        description:
            "آزمایش ادرار می‌تواند به شناسایی عفونت، پروتئین و بعضی مشکلات صحی کمک کند.",
        icon: Droplets,
        exams: [
            {
                title: "آزمایش عمومی ادرار",
                purpose:
                    "بررسی پروتئین، قند، خون و سایر نشانه‌های غیرطبیعی در ادرار.",
                type: "معمولاً روتین",
            },
            {
                title: "کشت ادرار",
                purpose:
                    "شناسایی باکتری در ادرار، حتی اگر مادر علایم واضح عفونت نداشته باشد؛ به‌ویژه در اوایل بارداری.",
                type: "توصیه‌شده در بسیاری از راهنماها",
            },
            {
                title: "بررسی پروتئین ادرار",
                purpose:
                    "به‌ویژه پس از هفته ۲۰، در کنار فشار خون و علایم دیگر برای ارزیابی احتمال پره‌اکلامپسی.",
                type: "بر اساس وضعیت مادر",
            },
            {
                title: "بررسی قند ادرار",
                purpose:
                    "ممکن است بخشی از آزمایش عمومی ادرار باشد، اما به‌تنهایی برای تشخیص دیابت بارداری کافی نیست.",
                type: "بررسی تکمیلی",
            },
        ],
    },
    {
        id: "ultrasound",
        number: "04",
        title: "سونوگرافی‌های بارداری",
        period: "بر اساس سن بارداری و وضعیت مادر",
        description:
            "سونوگرافی برای بررسی محل بارداری، سن جنین، تعداد جنین‌ها، رشد و بعضی ساختارهای بدن جنین استفاده می‌شود.",
        icon: Scan,
        exams: [
            {
                title: "سونوگرافی اوایل بارداری",
                purpose:
                    "در صورت نیاز برای بررسی محل بارداری، ضربان قلب جنین، تعداد جنین‌ها و ارزیابی بارداری.",
                type: "بر اساس نیاز",
            },
            {
                title: "سونوگرافی تعیین سن بارداری",
                purpose:
                    "معمولاً در هفته‌های ۱۱ تا ۱۴ برای اندازه‌گیری جنین و تخمین دقیق‌تر تاریخ زایمان.",
                type: "سه‌ماهه اول",
            },
            {
                title: "سونوگرافی شفافیت پشت گردن (NT)",
                purpose:
                    "در صورت انتخاب غربالگری سه‌ماهه اول، برای ارزیابی احتمال برخی اختلالات کروموزومی همراه با آزمایش‌های مربوط.",
                type: "اختیاری و غربالگری",
            },
            {
                title: "سونوگرافی بررسی ساختار جنین",
                purpose:
                    "معمولاً در هفته‌های ۱۸ تا ۲۲ برای بررسی ساختارهایی مانند مغز، قلب، ستون فقرات، شکم، اندام‌ها و جفت.",
                type: "سه‌ماهه دوم",
            },
            {
                title: "سونوگرافی بررسی رشد جنین",
                purpose:
                    "در صورت وجود نگرانی درباره رشد، اندازه جنین و وضعیت مایع آمنیوتیک.",
                type: "در صورت نیاز",
            },
            {
                title: "سونوگرافی داپلر",
                purpose:
                    "برای بررسی جریان خون در بعضی رگ‌های مادر و جنین، در شرایطی مانند اختلال رشد جنین یا بارداری پرخطر.",
                type: "در صورت نیاز",
            },
        ],
    },
    {
        id: "screening",
        number: "05",
        title: "آزمایش‌های غربالگری جنین",
        period: "بیشتر در سه‌ماهه اول و دوم",
        description:
            "غربالگری‌ها احتمال بعضی اختلالات را بررسی می‌کنند. نتیجه غربالگری به‌تنهایی تشخیص قطعی نیست.",
        icon: Microscope,
        exams: [
            {
                title: "غربالگری ترکیبی سه‌ماهه اول",
                purpose:
                    "ترکیب آزمایش خون مادر و اندازه‌گیری NT برای برآورد احتمال برخی اختلالات کروموزومی.",
                type: "انتخابی",
            },
            {
                title: "آزمایش NIPT",
                purpose:
                    "بررسی DNA آزاد جفت در خون مادر برای ارزیابی احتمال برخی اختلالات کروموزومی؛ نتیجه مثبت نیازمند بررسی تشخیصی است.",
                type: "غربالگری انتخابی",
            },
            {
                title: "غربالگری سه‌ماهه دوم",
                purpose:
                    "بعضی آزمایش‌های خون مانند تست چهارگانه در شرایط مشخص و بر اساس امکانات محل انجام می‌شوند.",
                type: "بر اساس نیاز و دسترسی",
            },
            {
                title: "آمنیوسنتز",
                purpose:
                    "نمونه‌گیری از مایع آمنیوتیک برای بررسی تشخیصی بعضی اختلالات ژنتیکی یا کروموزومی، در صورت وجود اندیکاسیون.",
                type: "تشخیصی و تخصصی",
            },
            {
                title: "نمونه‌برداری از پرزهای جفتی (CVS)",
                purpose:
                    "نمونه‌گیری از بافت جفت برای بررسی تشخیصی بعضی اختلالات ژنتیکی؛ تنها با مشوره متخصص.",
                type: "تشخیصی و تخصصی",
            },
        ],
    },
    {
        id: "growth",
        number: "06",
        title: "بررسی رشد و سلامت جنین",
        period: "از سه‌ماهه دوم تا پایان بارداری",
        description:
            "در مراجعات دوران بارداری، رشد جنین و وضعیت سلامت او به شکل منظم ارزیابی می‌شود.",
        icon: Baby,
        exams: [
            {
                title: "اندازه‌گیری ارتفاع رحم",
                purpose:
                    "پس از حدود هفته ۲۴، فاصله استخوان عانه تا بالای رحم اندازه‌گیری می‌شود تا رشد جنین پیگیری شود.",
                type: "معاینات پی‌درپی",
            },
            {
                title: "شنیدن ضربان قلب جنین",
                purpose:
                    "برای بررسی ضربان قلب جنین در زمان مناسب و با وسایل صحی.",
                type: "معاینات دوران بارداری",
            },
            {
                title: "بررسی حرکات جنین",
                purpose:
                    "مادر و کارمند صحی درباره الگوی معمول حرکات جنین صحبت می‌کنند. کاهش واضح حرکات نیازمند بررسی فوری است.",
                type: "سه‌ماهه دوم و سوم",
            },
            {
                title: "بررسی وضعیت قرارگیری جنین",
                purpose:
                    "در هفته‌های پایانی برای ارزیابی قرارگیری سر یا سایر بخش‌های جنین.",
                type: "سه‌ماهه سوم",
            },
            {
                title: "تست NST",
                purpose:
                    "ثبت ضربان قلب جنین و ارتباط آن با حرکات؛ معمولاً در بارداری‌های پرخطر یا با دستور متخصص.",
                type: "در صورت نیاز",
            },
            {
                title: "پروفایل بیوفیزیکی (BPP)",
                purpose:
                    "ترکیبی از سونوگرافی و ارزیابی ضربان قلب برای بررسی وضعیت جنین در شرایط خاص.",
                type: "در صورت نیاز",
            },
        ],
    },
    {
        id: "late",
        number: "07",
        title: "معاینات نزدیک زایمان",
        period: "هفته‌های ۳۵ تا ۴۰ و پس از آن بر اساس وضعیت",
        description:
            "در هفته‌های پایانی، وضعیت مادر و جنین، علایم زایمان و برنامه مراجعه به مرکز صحی بررسی می‌شود.",
        icon: CalendarDays,
        exams: [
            {
                title: "بررسی فشار خون و پروتئین ادرار",
                purpose:
                    "برای شناسایی نشانه‌های فشار خون بارداری و پره‌اکلامپسی.",
                type: "در مراجعات پایانی",
            },
            {
                title: "بررسی موقعیت جنین",
                purpose:
                    "ارزیابی اینکه جنین با سر، نشیمنگاه یا وضعیت دیگری قرار گرفته است.",
                type: "سه‌ماهه سوم",
            },
            {
                title: "غربالگری استرپتوکوک گروه B (GBS)",
                purpose:
                    "در بعضی کشورها معمولاً هفته ۳۵ تا ۳۷ با نمونه‌گیری انجام می‌شود؛ برنامه محلی ممکن است متفاوت باشد.",
                type: "مطابق راهنمای محل",
            },
            {
                title: "بررسی دهانه رحم",
                purpose:
                    "در صورت نیاز بالینی یا برای ارزیابی شرایط زایمان؛ معاینه داخلی برای همه مادران در هر مراجعه ضروری نیست.",
                type: "در صورت نیاز",
            },
            {
                title: "بررسی علایم شروع زایمان",
                purpose:
                    "ارزیابی انقباضات منظم، خروج مایع، خون‌ریزی و سایر نشانه‌های نیازمند مراجعه.",
                type: "نزدیک زایمان",
            },
        ],
    },
];

const routineChecks = [
    {
        icon: Activity,
        title: "فشار خون",
        description: "در هر تماس صحی اندازه‌گیری می‌شود.",
    },
    {
        icon: Scale,
        title: "وزن مادر",
        description: "برای پیگیری وضعیت تغذیه و تغییرات وزن.",
    },
    {
        icon: Baby,
        title: "رشد جنین",
        description: "در زمان مناسب با معاینه و اندازه‌گیری رحم.",
    },
    {
        icon: HeartPulse,
        title: "علایم و وضعیت مادر",
        description: "بررسی سردرد، تورم، درد و سایر نشانه‌ها.",
    },
];

const videos = [
    {
        id: "kSRR1HT1ENA",
        title: "معاینه فزیکی مادر باردار",
        category: "معاینات عمومی",
        description:
            "نمایش آموزشی مراحل معاینه عمومی و بررسی وضعیت مادر باردار.",
        source: "آموزش صحی",
    },
    {
        id: "-OyRJNG4Fko",
        title: "مراحل معاینه دوران بارداری",
        category: "معاینه بالینی",
        description:
            "نمایش مراحل یک مراجعه مراقبت پیش از زایمان، از گرفتن سابقه تا بررسی‌های بالینی.",
        source: "HMPD FKUB",
    },
    {
        id: "hUMMc6FVDkU",
        title: "سونوگرافی بررسی ساختار جنین",
        category: "سونوگرافی",
        description:
            "آشنایی با سونوگرافی حدود هفته ۲۰ و ساختارهایی که در این بررسی ارزیابی می‌شوند.",
        source: "آموزش سونوگرافی",
    },
];

const faqItems = [
    {
        question: "آیا تمام مادران به همه این آزمایش‌ها نیاز دارند؟",
        answer:
            "خیر. بعضی آزمایش‌ها برای بیشتر مادران توصیه می‌شوند، اما آزمایش‌های تخصصی بر اساس سابقه صحی، علایم، عوامل خطر و امکانات مرکز صحی تعیین می‌شوند.",
    },
    {
        question: "در دوران بارداری چند بار باید سونوگرافی انجام شود؟",
        answer:
            "سازمان جهانی صحت انجام حداقل یک سونوگرافی پیش از هفته ۲۴ را برای تعیین سن بارداری و بررسی بعضی موارد توصیه می‌کند. تعداد سونوگرافی‌های دیگر به وضعیت مادر و جنین بستگی دارد.",
    },
    {
        question: "آیا آزمایش غربالگری، بیماری جنین را قطعی تشخیص می‌دهد؟",
        answer:
            "خیر. غربالگری احتمال را بررسی می‌کند. اگر نتیجه نشان‌دهنده احتمال بالاتر باشد، متخصص ممکن است آزمایش تشخیصی را پیشنهاد کند.",
    },
    {
        question: "آیا معاینه داخلی برای همه مادران ضروری است؟",
        answer:
            "خیر. معاینه داخلی واژن فقط در شرایط مشخص و با دلیل بالینی انجام می‌شود و باید با توضیح و رضایت مادر باشد.",
    },
];

export default function PregnancyExaminations() {
    const [selectedVideo, setSelectedVideo] = useState<
        (typeof videos)[number] | null
    >(null);

    const [activeCategory, setActiveCategory] = useState("all");

    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const filteredGroups =
        activeCategory === "all"
            ? examinationGroups
            : examinationGroups.filter((group) => group.id === activeCategory);

    return (
        <main className="min-h-screen bg-[#FBF9F6] text-[#302B36]">

            {/* HERO */}
            <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-8 sm:pb-24">
                <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#AFA0C8]/15 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">

                    <div className="mb-12 flex flex-wrap items-center gap-2 text-xs text-[#817A87]">
                        <Link href="/" className="hover:text-[#62527A]">خانه</Link>
                        <span>/</span>
                        <Link href="/articles" className="hover:text-[#62527A]">کتابخانه صحی</Link>
                        <span>/</span>
                        <Link href="/pregnancy" className="hover:text-[#62527A]">دوران بارداری</Link>
                        <span>/</span>
                        <span className="font-semibold text-[#62527A]">معاینات بارداری</span>
                    </div>

                    <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

                        <div className="max-w-2xl">
                            <div className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#62527A]">
                                <span className="h-2 w-2 rounded-full bg-[#9EB7A5]" />
                                راهنمای معاینات و آزمایش‌ها
                            </div>

                            <h1 className="text-4xl font-bold leading-[1.7] tracking-tight sm:text-5xl lg:text-[58px]">
                                معاینات بارداری،
                                <span className="block text-[#62527A]">
                                    برای سلامت مادر و جنین
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-sm leading-9 text-[#716B78] sm:text-base">
                                از نخستین آزمایش خون تا سونوگرافی و بررسی‌های هفته‌های
                                پایانی؛ با معاینات مهم دوران بارداری آشنا شوید و بدانید
                                هر بررسی چه هدفی دارد و در چه زمانی انجام می‌شود.
                            </p>

                            <a
                                href="#examinations"
                                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#62527A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#514264]"
                            >
                                مشاهده فهرست معاینات
                                <ArrowLeft size={17} />
                            </a>
                        </div>

                        <div className="mx-auto flex w-full max-w-sm items-center justify-center">
                            <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-[#AFA0C8]/30 bg-[#AFA0C8]/10 sm:h-80 sm:w-80">
                                <div className="absolute inset-5 rounded-full border border-[#9EB7A5]/50" />
                                <div className="absolute inset-12 rounded-full border border-dashed border-[#62527A]/30" />

                                <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white shadow-lg shadow-[#62527A]/10">
                                    <ClipboardCheck size={40} className="text-[#62527A]" />
                                    <span className="mt-3 text-sm font-bold">مراقبت صحی</span>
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
            <section className="px-4 py-10 sm:px-8">
                <div className="mx-auto max-w-5xl rounded-[2rem] border border-[#AFA0C8]/20 bg-white p-6 shadow-sm sm:p-10">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                            <BookOpen size={23} />
                        </div>
                        <h2 className="text-2xl font-bold">چرا معاینات بارداری مهم‌اند؟</h2>
                    </div>

                    <p className="text-sm leading-9 text-[#716B78] sm:text-base">
                        معاینات دوران بارداری به بررسی سلامت مادر و روند رشد جنین
                        کمک می‌کنند. بعضی مشکلات مانند کم‌خونی، فشار خون بالا،
                        عفونت‌ها و دیابت بارداری ممکن است در ابتدا علامت واضحی
                        نداشته باشند. انجام بررسی‌های مناسب در زمان درست، فرصت
                        شناسایی و رسیدگی زودهنگام را فراهم می‌کند.
                    </p>

                    <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#9EB7A5]/15 p-4">
                        <Info size={20} className="mt-1 shrink-0 text-[#587B64]" />
                        <p className="text-sm leading-8 text-[#53685A]">
                            همه آزمایش‌ها برای همه مادران لازم نیستند. برنامه معاینات
                            باید توسط داکتر یا قابله و بر اساس وضعیت هر مادر تنظیم شود.
                        </p>
                    </div>
                </div>
            </section>

            {/* ROUTINE CHECKS */}
            <section className="px-4 py-14 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-8">
                        <span className="text-sm font-semibold text-[#62527A]">در هر مراجعه</span>
                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            بررسی‌های منظم دوران بارداری
                        </h2>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {routineChecks.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div key={item.title} className="rounded-2xl border border-[#AFA0C8]/20 bg-white p-5">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                                        <Icon size={22} />
                                    </div>
                                    <h3 className="mt-4 font-bold">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-7 text-[#817A87]">{item.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* EXAMINATION FILTERS */}
            <section id="examinations" className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-9 max-w-2xl">
                        <span className="text-sm font-semibold text-[#62527A]">فهرست کامل</span>
                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            انواع معاینات و آزمایش‌های بارداری
                        </h2>
                        <p className="mt-4 text-sm leading-8 text-[#817A87]">
                            یک دسته را انتخاب کنید یا تمام معاینات را ببینید.
                            برای خواندن توضیحات هر معاینه، بخش مربوط را باز کنید.
                        </p>
                    </div>

                    <div className="mb-8 flex flex-wrap gap-2">
                        {[
                            { id: "all", label: "همه معاینات" },
                            { id: "first", label: "معاینات اولیه" },
                            { id: "blood", label: "آزمایش خون" },
                            { id: "urine", label: "آزمایش ادرار" },
                            { id: "ultrasound", label: "سونوگرافی" },
                            { id: "screening", label: "غربالگری" },
                            { id: "growth", label: "رشد جنین" },
                            { id: "late", label: "نزدیک زایمان" },
                        ].map((category) => (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => setActiveCategory(category.id)}
                                className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${activeCategory === category.id
                                        ? "bg-[#62527A] text-white"
                                        : "border border-[#AFA0C8]/25 bg-white text-[#716B78] hover:bg-[#AFA0C8]/10"
                                    }`}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>

                    <div className="space-y-5">
                        {filteredGroups.map((group) => {
                            const Icon = group.icon;

                            return (
                                <details
                                    key={group.id}
                                    open={activeCategory !== "all"}
                                    className="group overflow-hidden rounded-2xl border border-[#AFA0C8]/20 bg-white"
                                >
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-7 [&::-webkit-details-marker]:hidden">
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                                                <Icon size={23} />
                                            </div>

                                            <div>
                                                <div className="mb-1 flex flex-wrap items-center gap-2">
                                                    <span className="text-[10px] font-bold text-[#AFA0C8]">
                                                        {group.number}
                                                    </span>
                                                    <h3 className="font-bold text-[#302B36]">{group.title}</h3>
                                                </div>
                                                <p className="text-xs text-[#938B99]">{group.period}</p>
                                            </div>
                                        </div>

                                        <ChevronDown size={21} className="shrink-0 text-[#62527A] transition group-open:rotate-180" />
                                    </summary>

                                    <div className="border-t border-[#AFA0C8]/15 px-5 py-6 sm:px-7">
                                        <p className="mb-6 text-sm leading-8 text-[#817A87]">
                                            {group.description}
                                        </p>

                                        <div className="grid gap-3 md:grid-cols-2">
                                            {group.exams.map((exam) => (
                                                <div key={exam.title} className="rounded-xl bg-[#FBF9F6] p-5">
                                                    <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                                                        <h4 className="font-bold text-[#302B36]">{exam.title}</h4>
                                                        <span className="rounded-lg bg-[#AFA0C8]/15 px-2.5 py-1.5 text-[10px] font-semibold text-[#62527A]">
                                                            {exam.type}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm leading-8 text-[#817A87]">
                                                        {exam.purpose}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </details>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* TIMELINE */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 max-w-2xl">
                        <span className="text-sm font-semibold text-[#62527A]">راهنمای زمان‌بندی</span>
                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            معاینات مهم در کدام هفته انجام می‌شوند؟
                        </h2>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-[#AFA0C8]/20 bg-white">
                        {[
                            ["اولین مراجعه", "سابقه صحی، فشار خون، وزن، CBC، گروه خونی و Rh، آزمایش‌های عفونت و ادرار بر اساس برنامه محل."],
                            ["هفته ۱۱ تا ۱۴", "سونوگرافی تعیین سن بارداری و در صورت انتخاب، غربالگری سه‌ماهه اول."],
                            ["هفته ۱۸ تا ۲۲", "سونوگرافی بررسی ساختار و اندام‌های جنین."],
                            ["هفته ۲۴ تا ۲۸", "غربالگری دیابت بارداری؛ بررسی کم‌خونی و سایر آزمایش‌ها بر اساس وضعیت مادر."],
                            ["هفته ۲۸ به بعد", "بررسی مجدد وضعیت خون و Rh در صورت نیاز و ادامه پیگیری رشد جنین."],
                            ["هفته ۳۵ تا ۳۷", "بررسی وضعیت جنین و در کشورهایی که توصیه می‌شود، آزمایش GBS."],
                            ["هفته ۳۶ تا ۴۰", "بررسی موقعیت جنین، علایم زایمان و برنامه‌ریزی برای تولد."],
                        ].map(([week, description], index) => (
                            <div key={week} className="flex gap-4 border-b border-[#AFA0C8]/15 p-5 last:border-0 sm:p-6">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#62527A]/10 text-sm font-bold text-[#62527A]">
                                    {index + 1}
                                </div>
                                <div>
                                    <h3 className="font-bold">{week}</h3>
                                    <p className="mt-2 text-sm leading-8 text-[#817A87]">{description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="mt-4 text-xs leading-7 text-[#938B99]">
                        این زمان‌بندی یک راهنمای عمومی است و جایگزین برنامه معاینات
                        مرکز صحی یا دستور متخصص نمی‌شود. ممکن است بعضی آزمایش‌ها
                        زودتر، دیرتر یا چند بار تکرار شوند.
                    </p>
                </div>
            </section>

            {/* IMPORTANT NOTES */}
            <section className="px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-5xl space-y-5">

                    <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
                        <div className="flex items-center gap-3">
                            <AlertTriangle className="shrink-0 text-amber-600" size={23} />
                            <h3 className="font-bold">تفاوت غربالگری و آزمایش تشخیصی</h3>
                        </div>
                        <p className="mt-3 text-sm leading-8 text-[#716B78]">
                            آزمایش غربالگری احتمال وجود یک مشکل را ارزیابی می‌کند،
                            اما تشخیص قطعی نیست. اگر نتیجه غربالگری غیرطبیعی باشد،
                            متخصص درباره آزمایش‌های تشخیصی و گزینه‌های بعدی توضیح می‌دهد.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-red-100 bg-red-50/60 p-6">
                        <div className="flex items-center gap-3">
                            <HeartPulse className="shrink-0 text-red-500" size={23} />
                            <h3 className="font-bold">در صورت علایم خطر منتظر نوبت آزمایش نمانید</h3>
                        </div>
                        <p className="mt-3 text-sm leading-8 text-[#716B78]">
                            خون‌ریزی، سردرد شدید، تاری دید، درد شدید شکم، خروج مایع
                            از واژن یا کاهش واضح حرکات جنین نیازمند ارزیابی فوری صحی است.
                        </p>
                    </div>

                </div>
            </section>

            {/* VIDEO LIBRARY */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <span className="text-sm font-semibold text-[#62527A]">
                                آموزش تصویری
                            </span>
                            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                                ویدیوهای معاینات بارداری
                            </h2>
                            <p className="mt-4 max-w-2xl text-sm leading-8 text-[#817A87]">
                                با تماشای ویدیوها با مراحل معاینه مادر و بررسی‌های
                                سونوگرافی بیشتر آشنا شوید.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[#62527A]">
                            <Video size={19} />
                            پخش داخل صفحه
                        </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {videos.map((video) => (
                            <button
                                key={video.id}
                                type="button"
                                onClick={() => setSelectedVideo(video)}
                                className="group overflow-hidden rounded-[1.5rem] border border-[#AFA0C8]/20 bg-white text-right transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="relative aspect-video bg-[#302B36]">
                                    <img
                                        src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                                        alt={video.title}
                                        className="h-full w-full object-cover opacity-90 transition group-hover:scale-[1.03] group-hover:opacity-100"
                                    />

                                    <div className="absolute inset-0 flex items-center justify-center bg-[#302B36]/20">
                                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#62527A] shadow-lg transition group-hover:scale-110">
                                            <Play size={24} fill="currentColor" />
                                        </span>
                                    </div>

                                    <span className="absolute bottom-3 right-3 rounded-lg bg-black/60 px-3 py-1.5 text-xs text-white">
                                        تماشای ویدیو
                                    </span>
                                </div>

                                <div className="p-5">
                                    <span className="rounded-lg bg-[#AFA0C8]/15 px-3 py-1.5 text-[10px] font-semibold text-[#62527A]">
                                        {video.category}
                                    </span>

                                    <h3 className="mt-4 font-bold text-[#302B36]">
                                        {video.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-[#817A87]">
                                        {video.description}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-[#AFA0C8]/15 pt-4">
                                        <span className="text-xs text-[#938B99]">{video.source}</span>
                                        <span className="flex items-center gap-2 text-xs font-bold text-[#62527A]">
                                            پخش ویدیو
                                            <ArrowLeft size={15} />
                                        </span>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    <p className="mt-5 text-xs leading-7 text-[#938B99]">
                        ویدیوهای فعلی به زبان انگلیسی هستند و ممکن است برای بعضی
                        کاربران نیاز به زیرنویس داشته باشند. محتوای ویدیوها آموزشی
                        است و جایگزین معاینه توسط متخصص نمی‌شود.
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
                        className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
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
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FBF9F6] text-[#62527A] hover:bg-[#AFA0C8]/20"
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

            {/* FAQ */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-5xl">
                    <div className="mb-8">
                        <span className="text-sm font-semibold text-[#62527A]">
                            پرسش‌های رایج
                        </span>
                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            درباره معاینات بارداری
                        </h2>
                    </div>

                    <div className="space-y-3">
                        {faqItems.map((faq, index) => (
                            <div key={faq.question} className="overflow-hidden rounded-2xl border border-[#AFA0C8]/20 bg-white">
                                <button
                                    type="button"
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="flex w-full items-center justify-between gap-4 p-5 text-right"
                                >
                                    <span className="text-sm font-bold">{faq.question}</span>
                                    <ChevronDown
                                        size={20}
                                        className={`shrink-0 text-[#62527A] transition ${openFaq === index ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {openFaq === index && (
                                    <div className="border-t border-[#AFA0C8]/15 px-5 py-4">
                                        <p className="text-sm leading-8 text-[#817A87]">
                                            {faq.answer}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL */}
            <section className="px-4 pb-20 pt-8 sm:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#AFA0C8]/25 bg-white px-6 py-12 sm:px-12 sm:py-16">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#AFA0C8]/15 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

                    <div className="relative mx-auto max-w-3xl text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#AFA0C8]/15 text-[#62527A]">
                            <HeartPulse size={27} />
                        </div>

                        <h2 className="mt-6 text-2xl font-bold leading-relaxed sm:text-3xl">
                            آگاهی امروز، مراقبت بهتر فردا
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-[#77717D] sm:text-base">
                            معاینات منظم و پیگیری توصیه‌های متخصص صحی به شما کمک
                            می‌کند تغییرات دوران بارداری را بهتر بشناسید و در زمان
                            مناسب مراقبت لازم را دریافت کنید.
                        </p>

                        <div className="mx-auto mt-8 h-px max-w-24 bg-[#AFA0C8]/50" />

                        <p className="mt-5 text-xs font-medium text-[#938B99]">
                            مادر؛ همراه آگاهی و سلامت بانوان
                        </p>
                    </div>
                </div>
            </section>

        </main>
    );
}
