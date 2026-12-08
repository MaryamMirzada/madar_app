
import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "مادر | همراه سلامت مادران",
    template: "%s | مادر",
  },
  description: "همراه آگاهی و سلامت مادر و کودک",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa-AF" dir="rtl">
      <body>
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
