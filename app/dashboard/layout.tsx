
import type { ReactNode } from "react";
import DashboardSidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export default function DashboardLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div
            dir="rtl"
            className="min-h-screen w-full overflow-x-hidden bg-[#FBF9F6]"
        >
            <DashboardSidebar />

            <main className="min-h-screen w-full min-w-0 px-3 py-5 md:mr-72 md:w-[calc(100%-18rem)] sm:px-5 lg:px-8">
                {/* <DashboardHeader /> */}

                {children}
            </main>
        </div>
    );
}
