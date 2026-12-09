
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
    Heart,
    LockKeyhole,
    Eye,
    EyeOff,
    ShieldCheck,
    CheckCircle2,
    ArrowLeft,
    ArrowRight,
    Sparkles,
} from "lucide-react";

export default function ResetPasswordPage() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage("");

        if (password.length < 8) {
            setMessage("رمز عبور باید حداقل ۸ حرف داشته باشد.");
            return;
        }

        if (password !== confirmPassword) {
            setMessage("رمز عبور و تأیید آن یکسان نیستند.");
            return;
        }

        // تغییر واقعی رمز عبور پس از اتصال Supabase فعال می‌شود.
        setSuccess(true);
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

                    {!success ? (
                        <>
                            {/* Heading */}
                            <div className="mb-8">
                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[22px] bg-[#F3EFF7] text-[#62527A]">
                                    <LockKeyhole size={30} />
                                </div>

                                <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F3EFF7] px-4 py-2 text-xs font-medium text-[#62527A]">
                                    <Sparkles size={14} />
                                    امنیت حساب کاربری
                                </span>

                                <h2 className="mb-3 text-3xl font-black text-[#302B36]">
                                    رمز عبور جدید
                                </h2>

                                <p className="text-sm leading-8 text-[#8B8491]">
                                    یک رمز عبور قوی برای حساب خود انتخاب کنید.
                                    رمز جدید باید حداقل ۸ حرف داشته باشد.
                                </p>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="space-y-5">

                                {/* New Password */}
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-2 block text-sm font-semibold text-[#302B36]"
                                    >
                                        رمز عبور جدید
                                    </label>

                                    <div className="relative">
                                        <LockKeyhole
                                            size={19}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                                        />

                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="رمز عبور جدید را وارد کنید"
                                            autoComplete="new-password"
                                            minLength={8}
                                            required
                                            className="w-full rounded-2xl border border-[#EAE6ED] bg-[#FBF9F6] py-4 pr-12 pl-12 text-sm text-[#302B36] outline-none transition placeholder:text-[#B7B0BC] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            aria-label="نمایش یا پنهان کردن رمز عبور"
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B8491] hover:text-[#62527A]"
                                        >
                                            {showPassword ? (
                                                <EyeOff size={19} />
                                            ) : (
                                                <Eye size={19} />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div>
                                    <label
                                        htmlFor="confirmPassword"
                                        className="mb-2 block text-sm font-semibold text-[#302B36]"
                                    >
                                        تأیید رمز عبور جدید
                                    </label>

                                    <div className="relative">
                                        <LockKeyhole
                                            size={19}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                                        />

                                        <input
                                            id="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            value={confirmPassword}
                                            onChange={(e) =>
                                                setConfirmPassword(e.target.value)
                                            }
                                            placeholder="رمز عبور را دوباره وارد کنید"
                                            autoComplete="new-password"
                                            required
                                            className="w-full rounded-2xl border border-[#EAE6ED] bg-[#FBF9F6] py-4 pr-12 pl-12 text-sm text-[#302B36] outline-none transition placeholder:text-[#B7B0BC] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowConfirmPassword(!showConfirmPassword)
                                            }
                                            aria-label="نمایش یا پنهان کردن تأیید رمز عبور"
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8B8491] hover:text-[#62527A]"
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOff size={19} />
                                            ) : (
                                                <Eye size={19} />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Password hint */}
                                <div className="flex items-start gap-2 rounded-xl bg-[#F5F2F7] p-3 text-xs leading-6 text-[#71677D]">
                                    <ShieldCheck size={17} className="mt-1 shrink-0 text-[#62527A]" />
                                    برای امنیت بیشتر، از رمز عبور قوی و غیرقابل حدس استفاده کنید.
                                </div>

                                {/* Error */}
                                {message && (
                                    <div
                                        role="alert"
                                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                                    >
                                        {message}
                                    </div>
                                )}

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#62527A] py-4 text-sm font-bold text-white shadow-lg shadow-[#62527A]/15 transition hover:-translate-y-0.5 hover:bg-[#514267] hover:shadow-xl"
                                >
                                    ذخیره رمز عبور جدید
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
                                رمز عبور تغییر کرد!
                            </h2>

                            <p className="mb-8 text-sm leading-8 text-[#8B8491]">
                                در نسخه متصل به سیستم، رمز عبور جدید شما ذخیره
                                خواهد شد و می‌توانید با آن وارد حساب خود شوید.
                            </p>

                            <Link
                                href="/login"
                                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#62527A] py-4 text-sm font-bold text-white transition hover:bg-[#514267]"
                            >
                                ورود به حساب کاربری
                                <ArrowLeft size={18} />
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
                            حساب امن،
                            <br />
                            تجربه مطمئن‌تر
                        </h2>

                        <p className="text-base leading-9 text-white/75">
                            با انتخاب رمز عبور مناسب، از حساب کاربری خود
                            محافظت کنید و با آرامش از امکانات آموزشی مادر
                            استفاده کنید.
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
