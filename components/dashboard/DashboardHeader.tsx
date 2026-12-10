
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
    Bell,
    ChevronLeft,
    Home,
    UserRound,
    Heart,
    LayoutDashboard,
    Sparkles,
} from "lucide-react";

const pageTitles: Record<
    string,
    { title: string; description: string }
> = {
    "/dashboard": {
        title: "داشبورد من",
        description: "اینجا می‌توانی وضعیت سلامت خود و کوچولویت را دنبال کنی.",
    },
    "/dashboard/pregnancy": {
        title: "وضعیت بارداری",
        description: "همراهی و پیگیری لحظه‌به‌لحظه دوران شیرین بارداری.",
    },
    "/dashboard/reminders": {
        title: "یادآوری‌های من",
        description: "برنامه مراقبت‌ها، معاینات و زمان‌بندی‌های مهم.",
    },
    "/dashboard/doctors": {
        title: "داکتران",
        description: "دسترسی به اطلاعات و خدمات داکتران.",
    },
    "/dashboard/settings": {
        title: "تنظیمات حساب",
        description: "مدیریت اطلاعات شخصی و تنظیمات حساب کاربری.",
    },
};

export default function DashboardHeader() {
    const pathname = usePathname();

    const currentPage = pageTitles[pathname] || {
        title: "فضای شخصی مادر",
        description: "همراه هم برای مراقبت بهتر از مادر و کودک.",
    };

    return (
        <header
            dir="rtl"
            className="relative mb-7 w-full overflow-hidden rounded-[28px] border border-[#EEE8F2] bg-white shadow-[0_8px_35px_rgba(48,43,54,0.045)]"
        >
            {/* Decorative background */}
            <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-[#AFA0C8]/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-40 w-40 rounded-full bg-[#9EB7A5]/15 blur-3xl" />

            <div className="relative px-5 py-5 sm:px-7 sm:py-6">

                {/* Top navigation */}
                <div className="flex items-center justify-between gap-3">

                    {/* Brand */}
                    <Link
                        href="/dashboard"
                        className="group flex items-center gap-3"
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#62527A] text-white shadow-md shadow-[#62527A]/15 transition group-hover:scale-105">
                            <Heart size={21} fill="white" />
                        </div>

                        <div>
                            <p className="text-lg font-extrabold tracking-tight text-[#302B36]">
                                مادر
                            </p>
                            <p className="text-[10px] font-medium tracking-wide text-[#9A91A0]">
                                مراقبت از مادر و کودک
                            </p>
                        </div>
                    </Link>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2">

                        <Link
                            href="/dashboard/reminders"
                            aria-label="یادآوری‌ها"
                            className="group relative flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F0ECF3] bg-[#FBF9F6] text-[#62527A] transition-all hover:border-[#AFA0C8] hover:bg-[#F2EEF6]"
                        >
                            <Bell
                                size={19}
                                className="transition group-hover:rotate-12"
                            />
                        </Link>

                        <Link
                            href="/dashboard/settings"
                            aria-label="تنظیمات پروفایل"
                            className="flex h-11 items-center gap-2 rounded-2xl border border-[#EAE3F0] bg-[#F5F1F8] px-3 text-[#62527A] transition hover:bg-[#EAE3F0]"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white">
                                <UserRound size={17} />
                            </div>
                            <span className="hidden text-xs font-bold sm:block">
                                پروفایل من
                            </span>
                        </Link>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-5 h-px bg-gradient-to-l from-transparent via-[#EAE3F0] to-transparent" />

                {/* Page information */}
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                    <div className="max-w-2xl">

                        {/* Small label */}
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F2EEF6] px-3 py-1.5 text-[11px] font-bold text-[#62527A]">
                            <Sparkles size={13} />
                            <span>همراه هم در مسیر سلامتی</span>
                        </div>

                        {/* Title */}
                        <h1 className="text-2xl font-extrabold leading-relaxed tracking-tight text-[#302B36] sm:text-3xl">
                            {currentPage.title}
                        </h1>

                        {/* Description */}
                        <p className="mt-1 max-w-xl text-xs leading-7 text-[#817989] sm:text-sm">
                            {currentPage.description}
                        </p>
                    </div>

                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 self-start rounded-xl border border-[#F0ECF3] bg-[#FBF9F6] px-3 py-2 text-[11px] text-[#9A91A0] sm:self-auto">
                        <Link
                            href="/dashboard"
                            className="flex items-center gap-1.5 transition hover:text-[#62527A]"
                        >
                            <Home size={14} />
                            <span>خانه</span>
                        </Link>

                        <ChevronLeft size={13} />

                        <span className="font-bold text-[#62527A]">
                            {currentPage.title}
                        </span>
                    </div>
                </div>
            </div>

            {/* Bottom accent */}
            <div className="h-[3px] w-full bg-gradient-to-l from-[#62527A] via-[#AFA0C8] to-[#9EB7A5]" />
        </header>
    );
}
