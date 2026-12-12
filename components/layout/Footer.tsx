
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Heart,
    ArrowLeft,
    BookOpen,
    Calculator,
    MessageCircle,
    ShieldCheck,
} from "lucide-react";

const quickLinks = [
    { label: "صفحه اصلی", href: "/" },
    { label: "مقالات", href: "/articles" },
    { label: "محاسبه‌گر", href: "/calculator" },
    { label: "خدمات ما", href: "/services" },
];

const serviceLinks = [
    {
        label: "مراقبت دوران بارداری",
        href: "/services",
        icon: Heart,
    },
    {
        label: "مقالات و آموزش‌های صحی",
        href: "/articles",
        icon: BookOpen,
    },
    {
        label: "محاسبه‌گرهای صحی",
        href: "/calculator",
        icon: Calculator,
    },
    {
        label: "دستیار هوش مصنوعی",
        href: "/ai-assistant",
        icon: MessageCircle,
    },
];

export default function Footer() {
    const [currentYear, setCurrentYear] = useState<number | null>(null);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="bg-[#302B36] text-white">
            {/* Main Footer */}
            <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-16 md:px-10 lg:px-16 lg:pt-20">
                <div
                    dir="rtl"
                    className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10"
                >
                    {/* Brand */}
                    <div className="flex flex-col items-start">
                        <Link
                            href="/"
                            className="mb-5 inline-flex flex-col items-center"
                            aria-label="صفحه اصلی مادر"
                        >
                            <span className="text-3xl font-extrabold leading-none text-white">
                                مادر
                            </span>

                            <span className="mt-2 text-[10px] font-bold tracking-[3px] text-[#AFA0C8]">
                                MADAR
                            </span>
                        </Link>

                        <p className="max-w-[290px] text-sm leading-8 text-white/65">
                            مادر، همراه آگاهی و سلامت مادر و کودک. با آموزش‌های
                            صحی و ابزارهای کاربردی، در مسیر مادری همراه شما هستیم.
                        </p>

                        <div className="mt-6 flex items-center gap-2 text-sm text-[#AFA0C8]">
                            <Heart size={16} />
                            <span>همراه شما در مسیر مادری</span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-6 text-base font-bold text-white">
                            دسترسی سریع
                        </h3>

                        <ul className="space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#AFA0C8]"
                                    >
                                        <ArrowLeft
                                            size={14}
                                            className="transition-transform group-hover:-translate-x-1"
                                        />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="mb-6 text-base font-bold text-white">
                            امکانات مادر
                        </h3>

                        <ul className="space-y-4">
                            {serviceLinks.map((service) => {
                                const Icon = service.icon;

                                return (
                                    <li key={service.label}>
                                        <Link
                                            href={service.href}
                                            className="group inline-flex items-center gap-3 text-sm text-white/65 transition-colors hover:text-[#AFA0C8]"
                                        >
                                            <Icon
                                                size={17}
                                                className="text-[#AFA0C8]"
                                            />
                                            {service.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Health Information */}
                    <div>
                        <h3 className="mb-6 text-base font-bold text-white">
                            آگاهی و سلامت
                        </h3>

                        <p className="text-sm leading-8 text-white/65">
                            هدف مادر، افزایش آگاهی خانواده‌ها درباره سلامت
                            مادر و کودک و فراهم‌سازی دسترسی آسان به معلومات
                            آموزشی و منابع صحی است.
                        </p>

                        <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                            <ShieldCheck
                                size={22}
                                className="mt-1 shrink-0 text-[#9EB7A5]"
                            />

                            <p className="text-xs leading-7 text-white/60">
                                معلومات این اپلیکیشن جنبه آموزشی دارد و
                                جایگزین معاینه و مشوره متخصص صحی نیست.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="mt-14 border-t border-white/10 pt-7">
                    <div
                        dir="rtl"
                        className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-right"
                    >
                        <p className="text-xs leading-7 text-white/50 sm:text-sm">
<<<<<<< HEAD
                            © {currentYear ?? ""} MADAR. تمام حقوق محفوظ است.
=======
                            © 2026 MADAR. تمام حقوق محفوظ است.
>>>>>>> 8e9ad74373a2d6ef0642c25ddb322d3cf6267d31
                        </p>

                        <p className="text-xs text-white/50 sm:text-sm">
                            ساخته‌شده با
                            <Heart
                                size={13}
                                className="mx-1 inline-block fill-[#AFA0C8] text-[#AFA0C8]"
                            />
                            برای سلامت مادر و کودک
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
