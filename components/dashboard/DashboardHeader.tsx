
"use client";

import { usePathname } from "next/navigation";
import {
    Bell,
    ChevronLeft,
    Home,
    LayoutDashboard,
    UserRound,
} from "lucide-react";
import Link from "next/link";

const pageTitles: Record<string, { title: string; description: string }> = {
    "/dashboard": {
        title: "داشبورد",
        description: "نمای کلی وضعیت سلامت مادر و کودک",
    },
    "/dashboard/pregnancy": {
        title: "وضعیت بارداری",
        description: "مدیریت اطلاعات و پیگیری دوران بارداری",
    },
    "/dashboard/reminders": {
        title: "یادآوری‌های من",
        description: "برنامه مراقبت‌ها و معاینات صحی",
    },
    "/dashboard/doctors": {
        title: "داکتران",
        description: "دسترسی به اطلاعات و خدمات داکتران",
    },
    "/dashboard/settings": {
        title: "تنظیمات حساب",
        description: "مدیریت اطلاعات شخصی و حساب کاربری",
    },
};

export default function DashboardHeader() {
    const pathname = usePathname();

    const currentPage =
        pageTitles[pathname] || {
            title: "فضای شخصی مادر",
            description: "مدیریت سلامت مادر و کودک",
        };

    return (
        <header
            dir="rtl"
            className="mb-6 w-full rounded-2xl border border-[#EEE9F1] bg-white px-4 py-4 shadow-sm sm:px-6"
        >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm text-[#817989]">
                    <LayoutDashboard
                        size={19}
                        className="text-[#62527A]"
                    />
                    <span className="font-semibold text-[#302B36]">
                        مادر
                    </span>
                    <ChevronLeft size={15} />
                    <span>فضای شخصی</span>
                </div>

                <div className="flex items-center gap-2">
                    <Link
                        href="/dashboard/reminders"
                        aria-label="یادآوری‌ها"
                        className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBF9F6] text-[#62527A] transition hover:bg-[#F2EEF6]"
                    >
                        <Bell size={19} />
                    </Link>

                    <Link
                        href="/dashboard/settings"
                        aria-label="پروفایل کاربر"
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2EEF6] text-[#62527A] transition hover:bg-[#EAE3F0]"
                    >
                        <UserRound size={19} />
                    </Link>
                </div>
            </div>

            {/* Page title */}
            <div className="mt-4 flex flex-col gap-2 border-t border-[#F0ECF3] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[#302B36] sm:text-2xl">
                        {currentPage.title}
                    </h1>

                    <p className="mt-1 text-xs leading-6 text-[#817989] sm:text-sm">
                        {currentPage.description}
                    </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#9A91A0]">
                    <Home size={15} />
                    <span>داشبورد</span>
                    <ChevronLeft size={13} />
                    <span className="font-semibold text-[#62527A]">
                        {currentPage.title}
                    </span>
                </div>
            </div>
        </header>
    );
}
