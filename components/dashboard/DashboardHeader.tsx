
"use client";

import { useEffect, useState } from "react";
import { Bell, Menu, UserRound } from "lucide-react";
// import { createClient } from "@/lib/supabase/client";

export default function DashboardHeader() {
    const [fullName, setFullName] = useState("مادر عزیز");
    const [email, setEmail] = useState("");

    useEffect(() => {
        async function loadUser() {
            const supabase = createClient();

            const { data } = await supabase.auth.getUser();

            if (data.user) {
                setEmail(data.user.email ?? "");

                setFullName(
                    data.user.user_metadata?.full_name ||
                    data.user.user_metadata?.name ||
                    "مادر عزیز"
                );
            }
        }

        loadUser();
    }, []);

    return (
        <header className="h-20 bg-white border-b border-[#EEE9F1] flex items-center justify-between px-4 sm:px-8">
            <div className="flex items-center gap-3">
                <div className="md:hidden">
                    <button
                        aria-label="منوی داشبورد"
                        className="p-2 rounded-xl hover:bg-gray-100"
                    >
                        <Menu size={23} />
                    </button>
                </div>

                <div>
                    <h2 className="font-bold text-[#302B36]">
                        داشبورد مادر
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">
                        به فضای شخصی خود خوش آمدید
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
                <button
                    aria-label="اعلان‌ها"
                    className="relative p-2 rounded-xl hover:bg-[#F2EEF6]"
                >
                    <Bell size={21} className="text-[#62527A]" />
                </button>

                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-[#EEE8F4] flex items-center justify-center">
                        <UserRound
                            size={21}
                            className="text-[#62527A]"
                        />
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-[#302B36]">
                            {fullName}
                        </p>
                        <p className="text-xs text-gray-400">
                            {email}
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}
