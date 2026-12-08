
import Link from "next/link";
import {
    ArrowLeft,
    BookOpen,
    CalendarDays,
    Play,
} from "lucide-react";

const services = [
    {
        id: 1,
        title: "آموزش و آگاهی صحی مادر و کودک",
        description:
            "مقاله‌های روان و قابل‌فهم، دسته‌بندی‌شده برای هر مرحله از مادر شدن.",
        status: "در دسترس",
        icon: BookOpen,
        href: "/articles",
        iconColor: "#62527A",
    },
    {
        id: 2,
        title: "محاسبه سن بارداری و تاریخ تخمینی زایمان",
        description:
            "برآورد هفته بارداری بر پایه تاریخ واردشده و مشاهده مرحله فعلی بارداری.",
        status: "در دسترس",
        icon: CalendarDays,
        href: "/calculator",
        iconColor: "#62527A",
    },
    {
        id: 3,
        title: "محتوای آموزشی و ویدیوهای مرتبط",
        description:
            "راهنمای موضوعی و فهرست ویدیوهای آموزشی برای یادگیری و آگاهی بیشتر.",
        status: "در برنامه آینده",
        icon: Play,
        href: "/services",
        iconColor: "#62527A",
    },
];

export default function ServicesSection() {
    return (
        <section className="bg-[#FBF9F6] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-[1200px]">

                {/* Section Header */}
                <div
                    dir="rtl"
                    className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
                >
                    <div>
                        <span className="mb-3 block text-sm font-semibold text-[#827394]">
                            آنچه در مادر می‌یابید
                        </span>

                        <h2 className="text-2xl font-extrabold leading-[1.7] text-[#302B36] sm:text-3xl">
                            خدماتی برای آگاهی و همراهی
                        </h2>
                    </div>

                    <Link
                        href="/services"
                        className="
                            inline-flex w-fit shrink-0 items-center
                            justify-center rounded-xl
                            border border-[#AFA0C8]
                            px-5 py-3
                            text-sm font-bold text-[#62527A]
                            transition-all duration-200
                            hover:bg-[#62527A]
                            hover:text-white
                        "
                    >
                        همه خدمات
                    </Link>
                </div>

                {/* Services Cards */}
                <div
                    dir="rtl"
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
                >
                    {services.map((service) => {
                        const Icon = service.icon;
                        const isAvailable = service.status === "در دسترس";

                        return (
                            <article
                                key={service.id}
                                className="
                                    group flex min-h-[225px] flex-col
                                    rounded-[20px]
                                    border border-[#EAE5EC]
                                    bg-white/60
                                    p-6
                                    transition-all duration-300
                                    hover:-translate-y-1
                                    hover:border-[#D8CBE8]
                                    hover:bg-white
                                    hover:shadow-[0_12px_30px_rgba(48,43,54,0.06)]
                                    sm:p-7
                                "
                            >
                                {/* Icon */}
                                <div className="mb-4 flex items-center justify-between">
                                    <div
                                        className="
                                            flex h-11 w-11 items-center
                                            justify-center rounded-xl
                                            bg-[#F0ECF5]
                                            transition-colors duration-200
                                            group-hover:bg-[#E8E0F0]
                                        "
                                    >
                                        <Icon
                                            size={21}
                                            strokeWidth={1.8}
                                            style={{ color: service.iconColor }}
                                        />
                                    </div>
                                </div>

                                {/* Status */}
                                <div className="mb-3">
                                    <span
                                        className={`
                                            inline-flex rounded-full px-3 py-1
                                            text-[11px] font-semibold
                                            ${isAvailable
                                                ? "bg-[#E8EEE7] text-[#627966]"
                                                : "bg-[#F0ECF5] text-[#76658A]"
                                            }
                                        `}
                                    >
                                        {service.status}
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="
                                    text-[16px] font-bold
                                    leading-[1.9] text-[#302B36]
                                    transition-colors
                                    group-hover:text-[#62527A]
                                ">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="
                                    mt-2 text-sm leading-[2]
                                    text-[#827B88]
                                ">
                                    {service.description}
                                </p>

                                {/* Link */}
                                <div className="mt-auto pt-5">
                                    <Link
                                        href={service.href}
                                        className="
                                            inline-flex items-center gap-2
                                            text-sm font-bold
                                            text-[#62527A]
                                            transition-colors
                                            hover:text-[#514265]
                                        "
                                    >
                                        بیشتر بدانید
                                        <ArrowLeft
                                            size={16}
                                            className="transition-transform duration-200 group-hover:-translate-x-1"
                                        />
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
