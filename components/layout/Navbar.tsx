
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, LogIn, Bot } from "lucide-react";

import logo from "../../public/images/لوگوی مادر و کودک.svg";

const navigation = [
    { label: "خانه", href: "/" },
    { label: "مقالات", href: "/articles" },
    { label: "محاسبه‌گر", href: "/calculator" },
    { label: "خدمات ما", href: "/services" },
    { label: "دستیار هوش مصنوعی", href: "/ai_assistant", icon: Bot },
    { label: "آموزش صحت", href: "/health_education" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border)] bg-white/95 backdrop-blur-md">
            <div className="container">
                <div className="flex h-[var(--header-height)] items-center justify-between gap-4">

                    {/* Logo */}
                    <Link
                        href="/"
                        aria-label="صفحه اصلی مادر"
                        className="flex shrink-0 items-center"
                        onClick={() => setIsOpen(false)}
                    >
                        <Image
                            src={logo}
                            alt="لوگوی مادر و کودک"
                            width={170}
                            height={65}
                            priority
                            className="h-[58px] w-auto object-contain"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="منوی اصلی"
                        className="hidden items-center gap-1 lg:flex"
                    >
                        {navigation.map((item) => {
                            const active = isActive(item.href);
                            const Icon = "icon" in item ? item.icon : null;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    aria-current={active ? "page" : undefined}
                                    className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${active
                                            ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
                                            : "text-[var(--color-text)] hover:bg-[var(--color-background)] hover:text-[var(--color-primary)]"
                                        }`}
                                >
                                    {Icon && <Icon size={16} />}
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Login Button */}
                    <Link
                        href="/login"
                        className="hidden shrink-0 items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[var(--color-primary-hover)] hover:shadow-md lg:inline-flex"
                    >
                        <LogIn size={17} />
                        ورود
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-navigation"
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-accent-light)] lg:hidden"
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-[var(--color-border)] bg-white shadow-lg lg:hidden"
                >
                    <nav
                        aria-label="منوی موبایل"
                        className="container flex flex-col gap-1 py-4"
                    >
                        {navigation.map((item) => {
                            const active = isActive(item.href);
                            const Icon = "icon" in item ? item.icon : null;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={active ? "page" : undefined}
                                    className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${active
                                            ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
                                            : "text-[var(--color-text)] hover:bg-[var(--color-background)]"
                                        }`}
                                >
                                    {Icon && <Icon size={17} />}
                                    {item.label}
                                </Link>
                            );
                        })}

                        <div className="my-2 border-t border-[var(--color-border)]" />

                        <Link
                            href="/login"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
                        >
                            <LogIn size={18} />
                            ورود به حساب کاربری
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
