
"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Eye,
    EyeOff,
    Heart,
    Mail,
    LockKeyhole,
    ArrowLeft,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage("");

        if (!email || !password) {
            setMessage("لطفاً ایمیل و رمز عبور خود را وارد کنید.");
            return;
        }

        setMessage("صفحه ورود آماده است. اتصال واقعی حساب کاربری بعداً فعال می‌شود.");
    };

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] lg:h-screen lg:overflow-hidden"
        >
            <div className="grid min-h-screen lg:h-full lg:grid-cols-2">

                {/* Login form */}
                <section className="flex items-center justify-center px-5 py-7 sm:px-10 lg:px-12 xl:px-16 lg:py-5">
                    <div className="w-full max-w-md">

                        {/* Logo */}
                        <Link href="/" className="mb-6 inline-flex items-center gap-2.5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#62527A] text-white">
                                <Heart size={21} fill="white" />
                            </div>

                            <div>
                                <h1 className="text-xl font-black text-[#302B36]">
                                    مادر
                                </h1>
                                <p className="text-[10px] text-[#8B8491]">
                                    همراه سلامت مادر و کودک
                                </p>
                            </div>
                        </Link>

                        {/* Heading */}
                        <div className="mb-6">
                            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#AFA0C8]/20 px-3 py-1.5 text-[11px] font-semibold text-[#62527A]">
                                <Sparkles size={13} />
                                خوش آمدید
                            </span>

                            <h2 className="mb-2 text-2xl font-black text-[#302B36] sm:text-3xl">
                                به مادر خوش آمدید
                            </h2>

                            <p className="text-xs leading-7 text-[#8B8491] sm:text-sm">
                                برای ادامه مسیر آگاهی و مراقبت از سلامت خود و فرزندتان،
                                وارد حساب کاربری خود شوید.
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-1.5 block text-xs font-bold text-[#302B36]"
                                >
                                    آدرس ایمیل
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={17}
                                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="example@email.com"
                                        autoComplete="email"
                                        required
                                        className="w-full rounded-xl border border-[#EAE6ED] bg-white py-3 pr-10 pl-4 text-left text-sm text-[#302B36] outline-none transition placeholder:text-[#B7B0BC] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10"
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label
                                        htmlFor="password"
                                        className="text-xs font-bold text-[#302B36]"
                                    >
                                        رمز عبور
                                    </label>

                                    <Link
                                        href="/auth/forgot_password"
                                        className="text-[11px] font-semibold text-[#62527A] hover:text-[#AFA0C8]"
                                    >
                                        رمز عبور را فراموش کرده‌اید؟
                                    </Link>
                                </div>

                                <div className="relative">
                                    <LockKeyhole
                                        size={17}
                                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="رمز عبور خود را وارد کنید"
                                        autoComplete="current-password"
                                        required
                                        className="w-full rounded-xl border border-[#EAE6ED] bg-white py-3 pr-10 pl-11 text-sm text-[#302B36] outline-none transition placeholder:text-[#B7B0BC] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label="نمایش یا پنهان کردن رمز عبور"
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B8491] hover:text-[#62527A]"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={17} />
                                        ) : (
                                            <Eye size={17} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Remember */}
                            <div className="flex items-center justify-between py-1">
                                <label className="flex cursor-pointer items-center gap-2 text-xs text-[#625D68]">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="h-4 w-4 accent-[#62527A]"
                                    />
                                    مرا به یاد داشته باش
                                </label>

                                <span className="flex items-center gap-1 text-[10px] text-[#9A939F]">
                                    <ShieldCheck size={14} />
                                    ورود امن
                                </span>
                            </div>

                            {message && (
                                <div
                                    role="status"
                                    className="rounded-xl border border-[#AFA0C8]/40 bg-[#F5F1F8] px-3 py-2.5 text-xs leading-6 text-[#62527A]"
                                >
                                    {message}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#62527A] py-3.5 text-sm font-bold text-white shadow-md shadow-[#62527A]/15 transition hover:bg-[#514267]"
                            >
                                ورود به حساب کاربری
                                <ArrowLeft size={17} />
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="my-4 flex items-center gap-3">
                            <div className="h-px flex-1 bg-[#EEEAF0]" />
                            <span className="text-[10px] text-[#A49DA9]">
                                یا ورود با
                            </span>
                            <div className="h-px flex-1 bg-[#EEEAF0]" />
                        </div>

                        {/* Google */}
                        <button
                            type="button"
                            onClick={() =>
                                setMessage("ورود با گوگل پس از تنظیم OAuth فعال می‌شود.")
                            }
                            className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#EAE6ED] bg-white py-3 text-xs font-semibold text-[#302B36] transition hover:border-[#AFA0C8] hover:bg-[#FBF9F6]"
                        >
                            <svg width="17" height="17" viewBox="0 0 48 48" aria-hidden="true">
                                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.73 7.18l7.98 6.19c4.66-4.3 7.35-10.63 7.35-17.84z" />
                                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z" />
                                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.98-6.19c-2.21 1.49-5.05 2.37-7.92 2.37-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                            </svg>
                            ادامه با حساب گوگل
                        </button>

                        {/* Signup */}
                        <p className="mt-5 text-center text-xs text-[#8B8491]">
                            هنوز حساب کاربری ندارید؟
                            <Link
                                href="/auth/signup"
                                className="mr-1 font-bold text-[#62527A] hover:text-[#AFA0C8]"
                            >
                                ثبت‌نام کنید
                            </Link>
                        </p>

                        <p className="mt-5 text-center text-[10px] text-[#B0AAB5]">
                            © 2026 مادر | تمام حقوق محفوظ است
                        </p>
                    </div>
                </section>

                {/* Image section */}
                <section className="relative hidden overflow-hidden bg-[#62527A] lg:block">

                    <Image
                        src="/images/pregnancy_img.jpg"
                        alt="مادر و کودک"
                        fill
                        priority
                        sizes="50vw"
                        className="object-cover object-center"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#302B36]/85 via-[#302B36]/20 to-[#62527A]/20" />

                    <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/20" />
                    <div className="absolute -bottom-28 -right-24 h-80 w-80 rounded-full border border-white/20" />

                    <div className="absolute right-7 top-7 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2.5 text-xs font-medium text-white shadow-lg backdrop-blur-md xl:right-10 xl:top-10">
                        <Heart size={15} fill="white" />
                        سلامت مادر، آینده کودک
                    </div>

                    <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/25 bg-white/15 p-6 shadow-2xl backdrop-blur-xl xl:bottom-10 xl:left-10 xl:right-10 xl:p-8">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-white">
                            <Heart size={25} fill="white" />
                        </div>

                        <span className="mb-2 block text-xs font-semibold text-white/80">
                            همراه شما در مسیر مادر شدن
                        </span>

                        <h2 className="mb-3 text-2xl font-black leading-relaxed text-white xl:text-3xl">
                            هر قدم برای سلامت،
                            <br />
                            یک قدم برای آینده
                        </h2>

                        <p className="max-w-md text-xs leading-7 text-white/90 xl:text-sm">
                            از دوران بارداری تا تولد و رشد کودک؛
                            با آگاهی بیشتر، مراقبت بهتر و اطمینان خاطر
                            در کنار خود و فرزندتان باشید.
                        </p>

                        <div className="mt-5 flex items-center gap-3 border-t border-white/25 pt-4">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                                <ShieldCheck size={18} className="text-white" />
                            </div>
                            <p className="text-[11px] leading-6 text-white/80">
                                آگاهی صحی، نخستین گام برای مراقبت بهتر است.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
