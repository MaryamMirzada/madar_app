
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";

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
    UserRound,
    LayoutDashboard,
    LogOut,
} from "lucide-react";

import logo from "../../public/images/لوگوی مادر و کودک.svg";
import { createClient } from "@/lib/supabase/client";

const navigation = [
    { label: "خانه", href: "/" },
    { label: "محاسبه‌گر", href: "/calculators" },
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
        href: "/articles/PregnancyPreparation",
        icon: HeartHandshake,
    },
    {
        label: "دوران بارداری",
        href: "/articles/PregnancyCare",
        icon: Baby,
    },
    {
        label: "معاینات دوران بارداری",
        href: "/articles/PregnancyExaminations",
        icon: ClipboardCheck,
    },
    {
        label: "آمادگی برای زایمان",
        href: "/articles/PregnancyReadiness",
        icon: HeartPulse,
    },
    {
        label: "زایمان و پس از آن",
        href: "/articles/ChildbirthGuide",
        icon: HeartPulse,
    },
    {
        label: "شیردهی",
        href: "/articles/BreastfeedingCare",
        icon: HeartHandshake,
    },
    {
        label: "مراقبت از نوزاد",
        href: "/articles/NewbornCare",
        icon: Baby,
    },
    {
        label: "صحت مادر",
        href: "/articles/MotherHealth",
        icon: ShieldPlus,
    },
];

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();

    const supabase = createClient();

    const [isOpen, setIsOpen] = useState(false);
    const [mobileLibraryOpen, setMobileLibraryOpen] = useState(false);

    const [user, setUser] = useState<User | null>(null);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const [avatarFailed, setAvatarFailed] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    // دریافت وضعیت کاربر از Supabase
    useEffect(() => {
        const getCurrentUser = async () => {
            const {
                data: { user },
            } = await supabase.auth.getUser();

            setUser(user);
        };

        getCurrentUser();

        // بررسی تغییر وضعیت ورود و خروج
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            setAvatarFailed(false);
            setProfileMenuOpen(false);
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [supabase]);

    // دریافت عکس پروفایل
    const avatarUrl =
        typeof user?.user_metadata?.avatar_url === "string"
            ? user.user_metadata.avatar_url
            : typeof user?.user_metadata?.picture === "string"
                ? user.user_metadata.picture
                : typeof user?.user_metadata?.photo_url === "string"
                    ? user.user_metadata.photo_url
                    : null;

    const showAvatar = Boolean(avatarUrl) && !avatarFailed;

    const userName =
        user?.user_metadata?.full_name ||
        user?.user_metadata?.name ||
        "حساب کاربری";

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";

        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const libraryActive = isActive("/articles");

    const closeMobileMenu = () => {
        setIsOpen(false);
        setMobileLibraryOpen(false);
        setProfileMenuOpen(false);
    };

    const linkClass = (active: boolean) =>
        `flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${active
            ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
            : "text-[var(--color-text)] hover:bg-[var(--color-background)] hover:text-[var(--color-primary)]"
        }`;

    // خروج از حساب کاربری
    const handleLogout = async () => {
        setLoggingOut(true);

        const { error } = await supabase.auth.signOut();

        if (error) {
            console.error("Logout error:", error.message);
            setLoggingOut(false);
            return;
        }

        setUser(null);
        setProfileMenuOpen(false);
        setIsOpen(false);
        setLoggingOut(false);

        router.push("/");
        router.refresh();
    };

    // کامپوننت عکس پروفایل
    const ProfileAvatar = ({ size = 42 }: { size?: number }) => (
        <div
            className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--color-primary-light)] bg-[var(--color-background)]"
            style={{ width: size, height: size }}
        >
            {showAvatar ? (
                <Image
                    src={avatarUrl!}
                    alt="عکس پروفایل مادر"
                    fill
                    sizes={`${size}px`}
                    unoptimized
                    onError={() => setAvatarFailed(true)}
                    className="object-cover"
                />
            ) : (
                <UserRound
                    size={size * 0.52}
                    className="text-[var(--color-primary)]"
                />
            )}
        </div>
    );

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
                        <Link
                            href="/"
                            aria-current={pathname === "/" ? "page" : undefined}
                            className={linkClass(isActive("/"))}
                        >
                            خانه
                        </Link>

                        {/* Health Library */}
                        <div className="group relative">
                            <Link
                                href="/articles"
                                aria-haspopup="true"
                                className={`${linkClass(libraryActive)} gap-1.5`}
                            >
                                <BookHeart size={17} />
                                کتابخانه صحی

                                <ChevronDown
                                    size={15}
                                    className="transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                                />
                            </Link>

                            <div className="invisible absolute right-0 top-full z-50 mt-2 w-[290px] translate-y-2 rounded-2xl border border-[var(--color-border)] bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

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

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                className={`flex items-center justify-between gap-2 rounded-xl px-3 py-3 text-sm transition-all ${isActive(item.href)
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
                                aria-current={
                                    isActive(item.href) ? "page" : undefined
                                }
                                className={linkClass(isActive(item.href))}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Account */}
                    <div className="relative hidden lg:block">

                        {!user ? (
                            <Link
                                href="/auth/login"
                                className="flex shrink-0 items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[var(--color-primary-hover)] hover:shadow-md"
                            >
                                <LogIn size={17} />
                                ورود
                            </Link>
                        ) : (
                            <>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setProfileMenuOpen((prev) => !prev)
                                    }
                                    aria-label="منوی حساب کاربری"
                                    aria-expanded={profileMenuOpen}
                                    className="flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white p-1.5 pr-3 transition hover:bg-[var(--color-background)]"
                                >
                                    <span className="max-w-[110px] truncate text-sm font-semibold text-[var(--color-text)]">
                                        {userName}
                                    </span>

                                    <ProfileAvatar size={40} />

                                    <ChevronDown
                                        size={15}
                                        className={`text-[var(--color-primary)] transition-transform ${profileMenuOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {profileMenuOpen && (
                                    <div className="absolute left-0 top-full z-[60] mt-3 w-64 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white p-2 shadow-xl">

                                        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-3 py-3">
                                            <ProfileAvatar size={46} />

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-bold text-[var(--color-text)]">
                                                    {userName}
                                                </p>
                                                <p className="truncate text-xs text-gray-500">
                                                    {user.email}
                                                </p>
                                            </div>
                                        </div>

                                        <Link
                                            href="/dashboard"
                                            onClick={() =>
                                                setProfileMenuOpen(false)
                                            }
                                            className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[var(--color-text)] transition hover:bg-[var(--color-background)] hover:text-[var(--color-primary)]"
                                        >
                                            <LayoutDashboard size={18} />
                                            داشبورد من
                                        </Link>

                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            disabled={loggingOut}
                                            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                                        >
                                            <LogOut size={18} />
                                            {loggingOut
                                                ? "در حال خروج..."
                                                : "خروج از حساب"}
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* Mobile Profile / Menu */}
                    <div className="flex items-center gap-2 lg:hidden">

                        {user && (
                            <button
                                type="button"
                                onClick={() =>
                                    setProfileMenuOpen((prev) => !prev)
                                }
                                aria-label="حساب کاربری"
                                className="rounded-full"
                            >
                                <ProfileAvatar size={40} />
                            </button>
                        )}

                        <button
                            type="button"
                            onClick={() => {
                                setIsOpen((prev) => !prev);
                                setProfileMenuOpen(false);
                            }}
                            aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
                            aria-expanded={isOpen}
                            aria-controls="mobile-navigation"
                            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary)]"
                        >
                            {isOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Profile Dropdown */}
            {profileMenuOpen && user && (
                <div className="absolute left-4 top-full z-[60] w-64 rounded-2xl border border-[var(--color-border)] bg-white p-3 shadow-xl lg:hidden">

                    <div className="flex items-center gap-3 border-b border-[var(--color-border)] pb-3">
                        <ProfileAvatar size={45} />

                        <div className="min-w-0">
                            <p className="truncate text-sm font-bold">
                                {userName}
                            </p>
                            <p className="truncate text-xs text-gray-500">
                                {user.email}
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/dashboard"
                        onClick={() => setProfileMenuOpen(false)}
                        className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm hover:bg-[var(--color-background)]"
                    >
                        <LayoutDashboard size={18} />
                        داشبورد من
                    </Link>

                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-600 hover:bg-red-50"
                    >
                        <LogOut size={18} />
                        {loggingOut ? "در حال خروج..." : "خروج از حساب"}
                    </button>
                </div>
            )}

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

                        {/* Mobile Library */}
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
                                        className={`transition-transform ${mobileLibraryOpen
                                                ? "rotate-180"
                                                : ""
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

                        {!user ? (
                            <Link
                                href="/auth/login"
                                onClick={closeMobileMenu}
                                className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white"
                            >
                                <LogIn size={17} />
                                ورود به حساب کاربری
                            </Link>
                        ) : (
                            <Link
                                href="/dashboard"
                                onClick={closeMobileMenu}
                                className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary-light)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)]"
                            >
                                <LayoutDashboard size={18} />
                                داشبورد من
                            </Link>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
