
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
    Menu,
    X,
    LogIn,
    ChevronDown,
    ChevronLeft,
    BookHeart,
    HeartPulse,
    CalendarHeart,
    Baby,
    ClipboardCheck,
    HeartHandshake,
    ShieldPlus,
} from "lucide-react";

import logo from "../../public/images/لوگوی مادر و کودک.svg";

const navigation = [
    { label: "خانه", href: "/" },
    { label: "محاسبه‌گر", href: "/calculator" },
    { label: "خدمات ما", href: "/services" },
    { label: "درباره ما", href: "/about" },
];

const healthCategories = [
    {
        label: "صحت قاعدگی (پریود)",
        href: "/articles/period",
        icon: CalendarHeart,
    },
    {
        label: "آمادگی برای بارداری",
        href: "/articles/pregnancy-planning",
        icon: HeartHandshake,
    },
    {
        label: "دوران بارداری",
        href: "/articles/pregnancy",
        icon: Baby,
    },
    {
        label: "معاینات دوران بارداری",
        href: "/articles/pregnancy-checkups",
        icon: ClipboardCheck,
    },
    {
        label: "آمادگی برای زایمان",
        href: "/articles/birth-preparation",
        icon: HeartPulse,
    },
    {
        label: "زایمان و پس از آن",
        href: "/articles/childbirth",
        icon: HeartPulse,
    },
    {
        label: "شیردهی",
        href: "/articles/breastfeeding",
        icon: HeartHandshake,
    },
    {
        label: "مراقبت از نوزاد",
        href: "/articles/newborn-care",
        icon: Baby,
    },
    {
        label: "صحت مادر",
        href: "/articles/maternal-health",
        icon: ShieldPlus,
    },
];

export default function Navbar() {
    const pathname = usePathname();

    const [isOpen, setIsOpen] = useState(false);
    const [mobileLibraryOpen, setMobileLibraryOpen] = useState(false);

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";

        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const libraryActive = isActive("/articles");

    const closeMobileMenu = () => {
        setIsOpen(false);
        setMobileLibraryOpen(false);
    };

    const linkClass = (active: boolean) =>
        `flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${active
            ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
            : "text-[var(--color-text)] hover:bg-[var(--color-background)] hover:text-[var(--color-primary)]"
        }`;

    return (
        <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border)] bg-white/95 backdrop-blur-md">

            <div className="container">
                <div className="flex h-[var(--header-height)] items-center justify-between gap-4">

                    {/* Logo */}
                    <Link
                        href="/"
                        aria-label="صفحه اصلی مادر"
                        onClick={closeMobileMenu}
                        className="flex shrink-0 items-center"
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

                        {/* Home */}
                        <Link
                            href="/"
                            aria-current={pathname === "/" ? "page" : undefined}
                            className={linkClass(isActive("/"))}
                        >
                            خانه
                        </Link>

                        {/* Health Library Dropdown */}
                        <div className="group relative">

                            <Link
                                href="/articles"
                                aria-haspopup="true"
                                aria-expanded={libraryActive ? true : undefined}
                                className={`${linkClass(libraryActive)} gap-1.5`}
                            >
                                <BookHeart size={17} />
                                کتابخانه صحی

                                {/* <ChevronDown
                                    size={15}
                                    className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                                /> */}
                            </Link>

                            {/* Dropdown Menu */}
                            <div
                                className="invisible absolute right-0 top-full z-50 mt-2 w-[290px] translate-y-2 rounded-2xl border border-[var(--color-border)] bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
                            >

                                <div className="mb-2 border-b border-[var(--color-border)] px-3 py-3">
                                    <p className="text-sm font-bold text-[var(--color-primary)]">
                                        کتابخانه صحی
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        معلومات و آموزش‌های صحی برای زنان و مادران
                                    </p>
                                </div>

                                <div className="max-h-[65vh] overflow-y-auto">

                                    {healthCategories.map((item) => {
                                        const Icon = item.icon;
                                        const active = isActive(item.href);

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                className={`flex items-center justify-between gap-2 rounded-xl px-3 py-3 text-sm transition-all ${active
                                                        ? "bg-[var(--color-primary-light)] text-[var(--color-primary)] font-semibold"
                                                        : "text-[var(--color-text)] hover:bg-[var(--color-background)] hover:text-[var(--color-primary)]"
                                                    }`}
                                            >
                                                <span className="flex items-center gap-3">
                                                    <Icon size={18} />
                                                    {item.label}
                                                </span>

                                                <ChevronLeft size={15} />
                                            </Link>
                                        );
                                    })}

                                </div>

                                <div className="mt-2 border-t border-[var(--color-border)] pt-2">
                                    <Link
                                        href="/articles"
                                        className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary-light)] px-3 py-3 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-accent-light)]"
                                    >
                                        <BookHeart size={17} />
                                        مشاهده تمام مطالب
                                    </Link>
                                </div>

                            </div>
                        </div>

                        {/* Other Navigation */}
                        {navigation.slice(1).map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive(item.href) ? "page" : undefined}
                                className={linkClass(isActive(item.href))}
                            >
                                {item.label}
                            </Link>
                        ))}

                    </nav>

                    {/* Desktop Login */}
                    <Link
                        href="/auth/login"
                        className="hidden shrink-0 items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[var(--color-primary-hover)] hover:shadow-md lg:inline-flex"
                    >
                        <LogIn size={17} />
                        ورود
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
                        aria-expanded={isOpen}
                        aria-controls="mobile-navigation"
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)] lg:hidden"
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

                        <Link
                            href="/"
                            onClick={closeMobileMenu}
                            className={linkClass(isActive("/"))}
                        >
                            خانه
                        </Link>

                        {/* Mobile Library Dropdown */}
                        <div className="overflow-hidden rounded-xl">

                            <div className="flex items-center">

                                <Link
                                    href="/articles"
                                    onClick={closeMobileMenu}
                                    className={`flex flex-1 items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold ${libraryActive
                                            ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
                                            : "text-[var(--color-text)]"
                                        }`}
                                >
                                    <BookHeart size={18} />
                                    کتابخانه صحی
                                </Link>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setMobileLibraryOpen((prev) => !prev)
                                    }
                                    aria-label="نمایش زیرمجموعه‌های کتابخانه صحی"
                                    aria-expanded={mobileLibraryOpen}
                                    className="flex h-11 w-11 items-center justify-center rounded-xl text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
                                >
                                    <ChevronDown
                                        size={19}
                                        className={`transition-transform duration-200 ${mobileLibraryOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                            </div>

                            {mobileLibraryOpen && (
                                <div className="mr-4 mt-1 border-r-2 border-[var(--color-primary-light)] pr-3">

                                    {healthCategories.map((item) => {
                                        const Icon = item.icon;

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={closeMobileMenu}
                                                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${isActive(item.href)
                                                        ? "bg-[var(--color-primary-light)] font-semibold text-[var(--color-primary)]"
                                                        : "text-[var(--color-text)] hover:bg-[var(--color-background)]"
                                                    }`}
                                            >
                                                <Icon size={17} />
                                                {item.label}
                                            </Link>
                                        );
                                    })}

                                </div>
                            )}

                        </div>

                        {/* Other Links */}
                        {navigation.slice(1).map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={closeMobileMenu}
                                className={linkClass(isActive(item.href))}
                            >
                                {item.label}
                            </Link>
                        ))}

                        <div className="my-2 border-t border-[var(--color-border)]" />

                        {/* Mobile Login */}
                        <Link
                            href="/auth/login"
                            onClick={closeMobileMenu}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white"
                        >
                            <LogIn size={17} />
                            ورود به حساب کاربری
                        </Link>

                    </nav>
                </div>
            )}

        </header>
    );
}
