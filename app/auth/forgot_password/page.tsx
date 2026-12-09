
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
    Heart,
    Mail,
    ArrowRight,
    ArrowLeft,
    LockKeyhole,
    ShieldCheck,
    CheckCircle2,
    Sparkles,
} from "lucide-react";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage("");

        if (!email.trim()) {
            setMessage("لطفاً آدرس ایمیل خود را وارد کنید.");
            return;
        }

        // ارسال واقعی لینک بازنشانی رمز در مرحله اتصال Supabase فعال می‌شود.
        setSubmitted(true);
    };

    return (
        <main
            dir="rtl"
            className="flex min-h-screen items-center justify-center bg-[#FBF9F6] px-4 py-8 sm:px-6"
        >
            <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] bg-white shadow-[0_20px_80px_rgba(48,43,54,0.08)] lg:grid-cols-2">

                {/* Form Section */}
                <section className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">

                    {/* Logo */}
                    <Link href="/" className="mb-12 inline-flex w-fit items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#62527A] text-white">
                            <Heart size={23} fill="white" />
                        </div>

                        <div>
                            <h1 className="text-2xl font-black text-[#302B36]">
                                مادر
                            </h1>
                            <p className="text-[10px] text-[#8B8491]">
                                همراه سلامت مادر و کودک
                            </p>
                        </div>
                    </Link>

                    {!submitted ? (
                        <>
                            {/* Icon */}
                            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-[22px] bg-[#F3EFF7] text-[#62527A]">
                                <LockKeyhole size={30} />
                            </div>

                            {/* Heading */}
                            <div className="mb-8">
                                <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F3EFF7] px-4 py-2 text-xs font-medium text-[#62527A]">
                                    <Sparkles size={14} />
                                    بازیابی حساب کاربری
                                </span>

                                <h2 className="mb-3 text-3xl font-black text-[#302B36]">
                                    رمز عبور خود را فراموش کرده‌اید؟
                                </h2>

                                <p className="text-sm leading-8 text-[#8B8491]">
                                    نگران نباشید! آدرس ایمیلی را که با آن
                                    ثبت‌نام کرده‌اید وارد کنید تا لینک
                                    بازنشانی رمز عبور برایتان ارسال شود.
                                </p>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-semibold text-[#302B36]"
                                    >
                                        آدرس ایمیل
                                    </label>

                                    <div className="relative">
                                        <Mail
                                            size={19}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                                        />

                                        <input
                                            id="email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="example@email.com"
                                            autoComplete="email"
                                            required
                                            className="w-full rounded-2xl border border-[#EAE6ED] bg-[#FBF9F6] py-4 pr-12 pl-4 text-left text-sm text-[#302B36] outline-none transition placeholder:text-[#B7B0BC] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10"
                                        />
                                    </div>
                                </div>

                                {message && (
                                    <div
                                        role="alert"
                                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                                    >
                                        {message}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#62527A] py-4 text-sm font-bold text-white shadow-lg shadow-[#62527A]/15 transition hover:-translate-y-0.5 hover:bg-[#514267] hover:shadow-xl"
                                >
                                    ارسال لینک بازنشانی
                                    <ArrowLeft size={18} />
                                </button>
                            </form>

                            <Link
                                href="/login"
                                className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-[#62527A] transition hover:text-[#AFA0C8]"
                            >
                                <ArrowRight size={17} />
                                بازگشت به صفحه ورود
                            </Link>
                        </>
                    ) : (
                        /* Success State */
                        <div className="py-8 text-center">
                            <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF2EC] text-[#63856B]">
                                <CheckCircle2 size={42} />
                            </div>

                            <h2 className="mb-4 text-3xl font-black text-[#302B36]">
                                درخواست شما ثبت شد
                            </h2>

                            <p className="mb-3 text-sm leading-8 text-[#8B8491]">
                                در نسخه متصل به سیستم، لینک بازنشانی رمز عبور
                                به آدرس زیر ارسال خواهد شد:
                            </p>

                            <p className="mb-7 break-all rounded-xl bg-[#FBF9F6] px-4 py-3 text-sm font-semibold text-[#62527A]">
                                {email}
                            </p>

                            <p className="mb-8 text-xs leading-7 text-[#9A939F]">
                                اگر ایمیلی دریافت نکردید، پوشه هرزنامه
                                (Spam) خود را نیز بررسی کنید.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setSubmitted(false);
                                    setMessage("");
                                }}
                                className="mb-4 w-full rounded-2xl border border-[#EAE6ED] py-4 text-sm font-semibold text-[#62527A] transition hover:bg-[#FBF9F6]"
                            >
                                تلاش دوباره
                            </button>

                            <Link
                                href="/login"
                                className="flex items-center justify-center gap-2 text-sm font-semibold text-[#62527A] hover:text-[#AFA0C8]"
                            >
                                <ArrowRight size={17} />
                                بازگشت به صفحه ورود
                            </Link>
                        </div>
                    )}

                    <p className="mt-12 text-center text-xs text-[#B0AAB5]">
                        © {new Date().getFullYear()} مادر | تمام حقوق محفوظ است
                    </p>
                </section>

                {/* Visual Section */}
                <section className="relative hidden min-h-[680px] overflow-hidden bg-[#62527A] p-12 lg:flex lg:flex-col lg:justify-between">

                    <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
                    <div className="absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full border border-white/10" />

                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white/90">
                            <Heart size={15} fill="white" />
                            همراه سلامت مادر و کودک
                        </div>
                    </div>

                    <div className="relative z-10 max-w-md">
                        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-[28px] border border-white/20 bg-white/10">
                            <ShieldCheck size={40} className="text-white" />
                        </div>

                        <h2 className="mb-6 text-4xl font-black leading-[1.8] text-white">
                            امنیت حساب شما
                            <br />
                            برای ما مهم است
                        </h2>

                        <p className="text-base leading-9 text-white/75">
                            حساب کاربری شما بخشی از تجربه شخصی‌تان در مادر
                            است. ما برای حفظ امنیت و حریم خصوصی شما اهمیت
                            ویژه قائل هستیم.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-6">
                        <p className="text-xs text-white/60">
                            امنیت و اعتماد، اولویت مادر
                        </p>
                        <LockKeyhole size={20} className="text-white/70" />
                    </div>
                </section>
            </div>
        </main>
    );
}
