
import Link from "next/link";
import {
    HeartPulse,
    CalendarDays,
    Bell,
    Stethoscope,
    ArrowLeft,
    BookOpen,
} from "lucide-react";

const cards = [
    {
        title: "وضعیت بارداری و صحت",
        description: "اطلاعات صحی و وضعیت بارداری خود را مدیریت کنید.",
        href: "/dashboard/pregnancy",
        icon: HeartPulse,
        color: "bg-[#EEE8F4]",
    },
    {
        title: "یادآوری‌های من",
        description: "برنامه مراقبت‌ها و معاینات خود را تنظیم کنید.",
        href: "/dashboard/reminders",
        icon: Bell,
        color: "bg-[#EAF1EB]",
    },
    {
        title: "ارتباط با داکتر",
        description: "برای دریافت مشوره صحی با داکتر ارتباط بگیرید.",
        href: "/dashboard/doctors",
        icon: Stethoscope,
        color: "bg-[#F2EEF6]",
    },
    {
        title: "تنظیمات حساب",
        description: "اطلاعات و تنظیمات حساب خود را مدیریت کنید.",
        href: "/dashboard/settings",
        icon: CalendarDays,
        color: "bg-[#F4F0E9]",
    },
];

export default function DashboardPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-8">

            <section className="rounded-3xl bg-[#62527A] p-6 sm:p-9 text-white relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                    <p className="text-sm text-white/80 mb-3">
                        فضای شخصی شما در مادر
                    </p>

                    <h1 className="text-2xl sm:text-3xl font-bold leading-relaxed">
                        به داشبورد مادر خوش آمدید!
                    </h1>

                    <p className="text-sm sm:text-base text-white/85 mt-3 leading-8">
                        در این بخش می‌توانید وضعیت صحت، یادآوری‌ها و
                        مراقبت‌های مربوط به خود و کودک‌تان را مدیریت کنید.
                    </p>

                    <Link
                        href="/dashboard/pregnancy"
                        className="inline-flex items-center gap-2 mt-6 bg-white text-[#62527A] px-5 py-3 rounded-xl text-sm font-bold hover:bg-[#FBF9F6] transition"
                    >
                        تکمیل اطلاعات صحی
                        <ArrowLeft size={17} />
                    </Link>
                </div>

                <HeartPulse
                    size={170}
                    className="absolute -left-8 -bottom-10 text-white/10"
                />
            </section>

            <section>
                <div className="mb-5">
                    <h2 className="text-xl font-bold text-[#302B36]">
                        امکانات حساب شما
                    </h2>
                    <p className="text-sm text-gray-500 mt-2">
                        برای استفاده از هر بخش، روی کارت مربوطه کلیک کنید.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {cards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <Link
                                key={card.href}
                                href={card.href}
                                className="bg-white rounded-2xl p-5 border border-[#EEE9F1] hover:shadow-md hover:-translate-y-1 transition duration-200"
                            >
                                <div className={`w-12 h-12 rounded-2xl ${card.color} flex items-center justify-center`}>
                                    <Icon
                                        size={23}
                                        className="text-[#62527A]"
                                    />
                                </div>

                                <h3 className="font-bold text-[#302B36] mt-5">
                                    {card.title}
                                </h3>

                                <p className="text-sm text-gray-500 leading-7 mt-2">
                                    {card.description}
                                </p>

                                <div className="flex items-center justify-end mt-5 text-[#62527A]">
                                    <ArrowLeft size={19} />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            <section className="bg-white rounded-2xl border border-[#EEE9F1] p-6">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#EAF1EB] flex items-center justify-center">
                        <BookOpen className="text-[#62527A]" />
                    </div>

                    <div>
                        <h3 className="font-bold text-[#302B36]">
                            آگاهی، بخشی از مراقبت است
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                            برای مطالعه مطالب آموزشی به وب‌سایت مادر مراجعه کنید.
                        </p>
                    </div>
                </div>

                <Link
                    href="/articles"
                    className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-[#62527A] hover:underline"
                >
                    مشاهده مقالات آموزشی
                    <ArrowLeft size={16} />
                </Link>
            </section>
        </div>
    );
}
