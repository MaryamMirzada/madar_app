
"use client";

import { usePathname } from "next/navigation";
import AppShell from "@/components/layout/AppShell";

export default function ConditionalAppShell({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const hideAppShell =
        pathname.startsWith("/dashboard") ||
        pathname.startsWith("/auth");

    if (hideAppShell) {
        return <>{children}</>;
    }

    return <AppShell>{children}</AppShell>;
}
