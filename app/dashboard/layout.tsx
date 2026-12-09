
import type { ReactNode } from "react";
import DashboardSidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default function DashboardLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div dir="rtl" className="min-h-screen bg-[#FBF9F6] md:flex">
            <DashboardSidebar />

            <div className="min-w-0 flex-1">
                <DashboardHeader />

                <main className="p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
