
import Link from "next/link";
import {
    CalendarDays,
    Baby,
    Weight,
    Activity,
    Timer,
    ChartNoAxesCombined,
    Droplets,
    Milk,
    Syringe,
    ArrowUpLeft,
    HeartPulse,
    type LucideIcon,
} from "lucide-react";

type Tool = {
    number: string;
    title: string;
    description: string;
    href: string;
    icon: LucideIcon;
    color: string;
    bg: string;
};

type ToolCategory = {
    id: string;
    number: string;
    title: string;
    description: string;
    tools: Tool[];
};

const categories: ToolCategory[] = [
    {
        id: "period",
        number: "01",
        title: "سلامت قاعدگی",
        description: "ابزارهای محاسبه و پیگیری دوره قاعدگی",
        tools: [
            {
                number: "01",
                title: "محاسبه‌گر دوره قاعدگی",
                description: "محاسبه زمان دوره بعدی و روزهای احتمالی تخمک‌گذاری",
                href: "/calculators/period",
                icon: CalendarDays,
                color: "#80669A",
                bg: "#F1EBF5",
            },
        ],
    },
    {
        id: "pregnancy",
        number: "02",
        title: "بارداری و سلامت مادر",
        description: "ابزارهای کاربردی از آغاز بارداری تا آمادگی زایمان",
        tools: [
            {
                number: "02",
                title: "محاسبه‌گر بارداری",
                description: "محاسبه هفته بارداری و تاریخ احتمالی زایمان",
                href: "/calculators/pregnancy",
                icon: Baby,
                color: "#62527A",
                bg: "#EEEAF3",
            },
            {
                number: "03",
                title: "شاخص توده بدنی",
                description: "محاسبه BMI براساس قد و وزن",
                href: "/calculators/bmi",
                icon: Weight,
                color: "#769786",
                bg: "#EDF3EF",
            },
            {
                number: "04",
                title: "حرکات جنین",
                description: "ثبت و پیگیری حرکت‌های جنین",
                href: "/calculators/fetal-movement",
                icon: Activity,
                color: "#B28A68",
                bg: "#F7F0EA",
            },
            {
                number: "05",
                title: "انقباضات رحم",
                description: "ثبت مدت و فاصله میان انقباضات",
                href: "/calculators/contractions",
                icon: Timer,
                color: "#987B9F",
                bg: "#F2EDF4",
            },
            {
                number: "06",
                title: "پیگیری افزایش وزن",
                description: "ثبت و مشاهده تغییرات وزن در بارداری",
                href: "/calculators/weight-tracker",
                icon: ChartNoAxesCombined,
                color: "#769786",
                bg: "#EDF3EF",
            },
            // {
            //     number: "07",
            //     title: "پیگیری مصرف آب",
            //     description: "ثبت میزان آب نوشیده‌شده در طول روز",
            //     href: "/calculators/water-intake",
            //     icon: Droplets,
            //     color: "#6F91A5",
            //     bg: "#EDF3F6",
            // },
        ],
    },
    {
        id: "baby",
        number: "03",
        title: "مراقبت از نوزاد",
        description: "ابزارهای پیگیری تغذیه، رشد و واکسیناسیون کودک",
        tools: [
            {
                number: "08",
                title: "پیگیری شیردهی",
                description: "ثبت زمان، مدت و دفعات شیردهی",
                href: "/calculators/breastfeeding",
                icon: Milk,
                color: "#A98778",
                bg: "#F6EFEB",
            },
            {
                number: "09",
                title: "پیگیری رشد نوزاد",
                description: "ثبت وزن، قد و اندازه دور سر کودک",
                href: "/calculators/baby-growth",
                icon: Baby,
                color: "#80669A",
                bg: "#F1EBF5",
            },
            {
                number: "10",
                title: "تقویم واکسیناسیون",
                description: "مشاهده و ثبت واکسین‌های نوزاد",
                href: "/calculators/vaccination",
                icon: Syringe,
                color: "#769786",
                bg: "#EDF3EF",
            },
        ],
    },
];

function ToolCard({ tool }: { tool: Tool }) {
    const Icon = tool.icon;

    return (
        <Link
            href={tool.href}
            className="group flex items-center gap-4 rounded-2xl border border-[#EDE9E5] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#AFA0C8]/60 hover:shadow-[0_12px_35px_rgba(48,43,54,0.06)] sm:p-5"
        >
            <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundColor: tool.bg, color: tool.color }}
            >
                <Icon size={25} strokeWidth={1.7} />
            </div>

            <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                    <h3 className="text-sm font-bold text-[#302B36] transition-colors group-hover:text-[#62527A] sm:text-base">
                        {tool.title}
                    </h3>
                </div>

                <p className="text-xs leading-6 text-[#8B8490] sm:text-sm">
                    {tool.description}
                </p>
            </div>

            <div className="flex shrink-0 flex-col items-center gap-1">
                <span className="text-[10px] font-medium text-[#B5AEB9]">
                    {tool.number}
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F5F3] text-[#62527A] transition-all duration-300 group-hover:bg-[#62527A] group-hover:text-white">
                    <ArrowUpLeft size={17} />
                </div>
            </div>
        </Link>
    );
}

export default function CalculatorsPage() {
    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] text-[#302B36]"
        >
            <div className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-10">

                {/* PAGE HEADER */}
                <header className="mb-12 border-b border-[#EAE5DF] pb-8">
                    <div className="mb-5 flex items-center gap-2 text-[#62527A]">
                        <HeartPulse size={19} strokeWidth={1.8} />
                        <span className="text-xs font-semibold tracking-wide">
                            MADAR / HEALTH TOOLS
                        </span>
                    </div>

                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <h1 className="text-3xl font-bold leading-relaxed tracking-tight sm:text-4xl">
                                محاسبه‌گر سلامت مادر
                            </h1>

                            <p className="mt-2 max-w-2xl text-sm leading-8 text-[#827B87] sm:text-base">
                                ابزارهای ساده و کاربردی برای محاسبه و پیگیری سلامت
                                مادر و کودک در هر مرحله از زندگی.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 rounded-xl border border-[#EAE5DF] bg-white px-4 py-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F1EDF5] text-[#62527A]">
                                <HeartPulse size={19} />
                            </div>
                            <div>
                                <p className="text-lg font-bold text-[#302B36]">۱۰</p>
                                <p className="text-[11px] text-[#89838E]">
                                    ابزار کاربردی
                                </p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* TOOL CATEGORIES */}
                <div className="space-y-14">
                    {categories.map((category) => (
                        <section key={category.id} id={category.id}>

                            {/* CATEGORY HEADING */}
                            <div className="mb-6 flex items-center gap-4">
                                <span className="text-2xl font-light text-[#AFA0C8]">
                                    {category.number}
                                </span>

                                <div className="min-w-0 flex-1">
                                    <h2 className="text-lg font-bold sm:text-xl">
                                        {category.title}
                                    </h2>
                                    <p className="mt-1 text-xs leading-6 text-[#938C97] sm:text-sm">
                                        {category.description}
                                    </p>
                                </div>

                                <span className="rounded-lg bg-[#F0ECF3] px-3 py-2 text-xs font-semibold text-[#62527A]">
                                    {category.tools.length} ابزار
                                </span>
                            </div>

                            {/* CATEGORY TOOLS */}
                            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                                {category.tools.map((tool) => (
                                    <ToolCard key={tool.number} tool={tool} />
                                ))}
                            </div>

                        </section>
                    ))}
                </div>

                {/* BOTTOM NOTE */}
                <div className="mt-16 flex items-start gap-3 border-t border-[#EAE5DF] pt-7">
                    <div className="mt-1 text-[#9EB7A5]">
                        <HeartPulse size={20} />
                    </div>

                    <div>
                        <h3 className="text-sm font-bold">
                            مراقبت آگاهانه، مادر سالم‌تر
                        </h3>
                        <p className="mt-2 max-w-3xl text-xs leading-7 text-[#89838E]">
                            نتایج ابزارها برای آگاهی و پیگیری معلومات صحی هستند
                            و جایگزین معاینه و مشوره داکتر یا قابله نمی‌شوند.
                            در صورت مشاهده علایم خطر، به مرکز صحی مراجعه کنید.
                        </p>
                    </div>
                </div>

            </div>
        </main>
    );
}
