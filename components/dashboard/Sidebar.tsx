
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
        title: "صفحه اصلی",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "وضعیت بارداری و صحت",
        href: "/dashboard/pregnancy",
        icon: HeartPulse,
    },
    {
        title: "یادآوری‌ها",
        href: "/dashboard/reminders",
        icon: Bell,
    },
    {
        title: "ارتباط با داکتر",
        href: "/dashboard/doctors",
        icon: Stethoscope,
    },
    {
        title: "تنظیمات حساب",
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

    return (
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

                    const active =
                        pathname === item.href ||
                        (item.href !== "/dashboard" &&
                            pathname.startsWith(item.href + "/"));

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${active
                                    ? "bg-[#62527A] text-white shadow-sm"
                                    : "text-[#302B36] hover:bg-[#F2EEF6]"
                                }`}
                        >
                            <Icon size={20} />

                            <span className="text-sm font-medium">
                                {item.title}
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
    );
}
