
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    HeartPulse,
    Bell,
    Stethoscope,
    Settings,
    LogOut,
    Heart,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

const menuItems = [
    {
        title: "خانه",
        fullTitle: "صفحه اصلی",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "صحت",
        fullTitle: "وضعیت بارداری و صحت",
        href: "/dashboard/pregnancy",
        icon: HeartPulse,
    },
    {
        title: "یادآوری",
        fullTitle: "یادآوری‌ها",
        href: "/dashboard/reminders",
        icon: Bell,
    },
    {
        title: "داکتر",
        fullTitle: "ارتباط با داکتر",
        href: "/dashboard/doctors",
        icon: Stethoscope,
    },
    {
        title: "تنظیمات",
        fullTitle: "تنظیمات حساب",
        href: "/dashboard/settings",
        icon: Settings,
    },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    async function handleLogout() {
        const supabase = createClient();

        await supabase.auth.signOut();

        router.replace("/auth/login");
        router.refresh();
    }

    function isActive(href: string) {
        return (
            pathname === href ||
            (href !== "/dashboard" &&
                pathname.startsWith(href + "/"))
        );
    }

    return (
        <>
            {/* Desktop Sidebar */}
            <aside
                dir="rtl"
                className="
                    hidden md:flex
                    fixed right-0 top-0
                    z-50
                    h-screen w-72
                    flex-col
                    overflow-y-auto
                    bg-white
                    border-l border-[#EEE9F1]
                    p-5
                "
            >
                {/* Logo */}
                <Link
                    href="/dashboard"
                    className="flex items-center gap-3 px-2 py-4 mb-8"
                >
                    <div className="w-11 h-11 rounded-2xl bg-[#62527A] flex items-center justify-center">
                        <Heart className="text-white" size={24} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-[#62527A]">
                            مادر
                        </h1>
                        <p className="text-xs text-gray-400">
                            همراه سلامت مادر و کودک
                        </p>
                    </div>
                </Link>

                {/* Navigation */}
                <p className="text-xs text-gray-400 font-semibold px-3 mb-3">
                    منوی داشبورد
                </p>

                <nav className="flex flex-col gap-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 ${active
                                        ? "bg-[#62527A] text-white shadow-sm"
                                        : "text-[#302B36] hover:bg-[#F2EEF6]"
                                    }`}
                            >
                                <Icon size={20} />

                                <span className="text-sm font-medium">
                                    {item.fullTitle}
                                </span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Section */}
                <div className="mt-auto pt-6">
                    <div className="rounded-2xl bg-[#FBF9F6] p-4 mb-4">
                        <p className="text-sm font-semibold text-[#302B36]">
                            مراقبت از خود را فراموش نکنید
                        </p>

                        <p className="text-xs text-gray-500 mt-2 leading-6">
                            آگاهی و مراقبت منظم، بخشی از سلامت مادر و کودک است.
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition"
                    >
                        <LogOut size={19} />
                        <span className="text-sm font-medium">
                            خروج از حساب
                        </span>
                    </button>
                </div>
            </aside>

            {/* Mobile Bottom Navigation */}
            <nav
                dir="rtl"
                className="
                    md:hidden
                    fixed bottom-0 right-0 left-0
                    z-[100]
                    bg-white/95
                    backdrop-blur-xl
                    border-t border-[#EEE9F1]
                    px-2
                    pt-2
                    pb-[max(8px,env(safe-area-inset-bottom))]
                    shadow-[0_-5px_25px_rgba(48,43,54,0.06)]
                "
            >
                <div className="grid grid-cols-5 gap-1">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-label={item.fullTitle}
                                aria-current={active ? "page" : undefined}
                                className={`
                                    relative
                                    flex flex-col
                                    items-center
                                    justify-center
                                    gap-1
                                    py-2
                                    rounded-xl
                                    transition-all
                                    duration-200
                                    ${active
                                        ? "text-[#62527A]"
                                        : "text-[#A49BAB] hover:text-[#62527A]"
                                    }
                                `}
                            >
                                {active && (
                                    <span className="absolute top-0 w-8 h-[3px] rounded-full bg-[#62527A]" />
                                )}

                                <div
                                    className={`
                                        w-9 h-8
                                        flex items-center justify-center
                                        rounded-xl
                                        transition-all
                                        ${active
                                            ? "bg-[#F2EEF6]"
                                            : ""
                                        }
                                    `}
                                >
                                    <Icon
                                        size={21}
                                        strokeWidth={active ? 2.4 : 1.8}
                                    />
                                </div>

                                <span
                                    className={`
                                        text-[10px]
                                        whitespace-nowrap
                                        ${active
                                            ? "font-bold"
                                            : "font-medium"
                                        }
                                    `}
                                >
                                    {item.title}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </>
    );
}
