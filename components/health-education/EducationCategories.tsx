
import Link from "next/link";
import {
    Baby,
    HeartPulse,
    Apple,
    Stethoscope,
    CalendarHeart,
    HeartHandshake,
    ShieldCheck,
    Activity,
    ArrowLeft,
} from "lucide-react";

const categories = [
    {
        id: "pregnancy",
        title: "دوران بارداری",
        description: "مراقبت‌های دوران حاملگی، تغییرات بدن و علایم خطر",
        icon: HeartPulse,
        color: "bg-[#62527A]/10 text-[#62527A]",
        count: "آموزش‌های بارداری",
    },
    {
        id: "birth",
        title: "آمادگی برای ولادت",
        description: "مراحل ولادت، آمادگی مادر و شناخت علایم خطر",
        icon: CalendarHeart,
        color: "bg-[#9EB7A5]/20 text-[#627E69]",
        count: "آموزش‌های ولادت",
    },
    {
        id: "postpartum",
        title: "مراقبت بعد از ولادت",
        description: "سلامت مادر، بهبودی و مراقبت‌های پس از زایمان",
        icon: HeartHandshake,
        color: "bg-[#AFA0C8]/20 text-[#62527A]",
        count: "مراقبت‌های مادر",
    },
    {
        id: "nutrition",
        title: "تغذیه مادر و کودک",
        description: "تغذیه سالم، مواد ضروری و عادت‌های غذایی",
        icon: Apple,
        color: "bg-[#9EB7A5]/20 text-[#627E69]",
        count: "آموزش‌های تغذیه",
    },
    {
        id: "breastfeeding",
        title: "شیردهی",
        description: "شروع شیردهی، وضعیت درست و فواید شیر مادر",
        icon: HeartPulse,
        color: "bg-[#62527A]/10 text-[#62527A]",
        count: "آموزش‌های شیردهی",
    },
    {
        id: "newborn",
        title: "مراقبت از نوزاد",
        description: "مراقبت روزهای نخست، نظافت و علایم خطر نوزاد",
        icon: Baby,
        color: "bg-[#AFA0C8]/20 text-[#62527A]",
        count: "آموزش‌های نوزاد",
    },
    {
        id: "vaccination",
        title: "واکسیناسیون",
        description: "اهمیت واکسین‌ها و زمان‌بندی واکسین کودک",
        icon: ShieldCheck,
        color: "bg-[#9EB7A5]/20 text-[#627E69]",
        count: "آموزش‌های واکسین",
    },
    {
        id: "child-health",
        title: "سلامت و رشد کودک",
        description: "رشد، تکامل و مراقبت‌های صحی دوران کودکی",
        icon: Activity,
        color: "bg-[#62527A]/10 text-[#62527A]",
        count: "آموزش‌های کودک",
    },
];

export default function EducationCategories() {
    return (
        <section
            id="education-categories"
            className="bg-white px-5 py-16 sm:px-8 lg:py-20"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <span className="text-sm font-bold text-[#62527A]">
                            موضوعات آموزشی
                        </span>
                        <h2 className="mt-3 text-2xl font-extrabold text-[#302B36] sm:text-3xl">
                            از کدام بخش می‌خواهید یاد بگیرید؟
                        </h2>
                        <p className="mt-3 max-w-2xl text-sm leading-8 text-[#817A85]">
                            آموزش‌های صحی را بر اساس مرحله زندگی و نیاز خود
                            انتخاب کنید.
                        </p>
                    </div>

                    <Link
                        href="#video-library"
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#62527A] transition hover:gap-3"
                    >
                        مشاهده ویدیوها
                        <ArrowLeft size={17} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={category.id}
                                href={`/health-education?category=${category.id}#video-library`}
                                className="group rounded-2xl border border-[#302B36]/[0.07] bg-[#FBF9F6] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#AFA0C8] hover:bg-white hover:shadow-[0_12px_35px_rgba(48,43,54,0.07)]"
                            >
                                <div className="flex items-start justify-between">
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${category.color}`}>
                                        <Icon size={23} strokeWidth={1.8} />
                                    </div>

                                    <ArrowLeft
                                        size={18}
                                        className="mt-1 text-[#AFA0C8] transition group-hover:-translate-x-1 group-hover:text-[#62527A]"
                                    />
                                </div>

                                <h3 className="mt-5 text-base font-bold text-[#302B36]">
                                    {category.title}
                                </h3>

                                <p className="mt-2 min-h-[52px] text-sm leading-7 text-[#817A85]">
                                    {category.description}
                                </p>

                                <div className="mt-4 border-t border-[#302B36]/[0.07] pt-3">
                                    <span className="text-xs font-medium text-[#62527A]">
                                        {category.count}
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
