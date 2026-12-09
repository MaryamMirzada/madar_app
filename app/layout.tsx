
import type { Metadata } from "next";
import ConditionalAppShell from "@/components/layout/ConditionalAppShell";
import "./globals.css";

export const metadata: Metadata = {
    title: "مادر | همراه سلامت مادر و کودک",
    description: "آگاهی و مراقبت از مادر و کودک",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fa" dir="rtl">
            <body>
                <ConditionalAppShell>
                    {children}
                </ConditionalAppShell>
            </body>
        </html>
    );
}
