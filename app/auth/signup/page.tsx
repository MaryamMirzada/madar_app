
"use client";

import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
    Heart,
    UserRound,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowLeft,
    ShieldCheck,
    Sparkles,
    CheckCircle2,
    LoaderCircle,
    Baby,
    HeartPulse,
    Flower2,
    ArrowUpLeft,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [acceptedTerms, setAcceptedTerms] = useState(false);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState<"error" | "success">("error");

    const [loading, setLoading] = useState(false);
    const [currentYear, setCurrentYear] = useState<number | null>(null);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (loading) return;

        setMessage("");

        const cleanName = fullName.trim();
        const cleanEmail = email.trim().toLowerCase();

        if (cleanName.length < 2) {
            setMessageType("error");
            setMessage("لطفاً نام کامل خود را به‌درستی وارد کنید.");
            return;
        }

        if (password.length < 8) {
            setMessageType("error");
            setMessage("رمز عبور باید حداقل ۸ حرف داشته باشد.");
            return;
        }

        if (password !== confirmPassword) {
            setMessageType("error");
            setMessage("رمز عبور و تأیید آن یکسان نیستند.");
            return;
        }

        if (!acceptedTerms) {
            setMessageType("error");
            setMessage("لطفاً شرایط استفاده و حریم خصوصی را تأیید کنید.");
            return;
        }

        setLoading(true);

        try {
            const supabase = createClient();

            const { data, error } = await supabase.auth.signUp({
                email: cleanEmail,
                password,
                options: {
                    data: {
                        full_name: cleanName,
                    },
                },
            });

            if (error) {
                setMessageType("error");

                if (
                    error.message.toLowerCase().includes("already registered") ||
                    error.message.toLowerCase().includes("already exists")
                ) {
                    setMessage("این ایمیل قبلاً ثبت شده است. لطفاً وارد حساب خود شوید.");
                } else {
                    setMessage(error.message);
                }

                return;
            }

            if (data.session) {
                router.replace("/dashboard");
                router.refresh();
                return;
            }

            setMessageType("success");
            setMessage(
                "حساب شما ساخته شد. برای فعال‌سازی حساب، ایمیل خود را بررسی کنید."
            );
        } catch (error) {
            console.error("Signup error:", error);

            setMessageType("error");
            setMessage("ارتباط با سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کنید.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignup = async () => {
        if (loading) return;

        setLoading(true);
        setMessage("");

        try {
            const supabase = createClient();

            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
                },
            });

            if (error) {
                setMessageType("error");
                setMessage(error.message);
                setLoading(false);
            }
        } catch (error) {
            console.error("Google signup error:", error);

            setMessageType("error");
            setMessage("اتصال به گوگل برقرار نشد. لطفاً دوباره تلاش کنید.");
            setLoading(false);
        }
    };

    return (
        <main
            dir="rtl"
            className="relative min-h-dvh w-full overflow-hidden bg-[#FBF9F6] text-[#302B36]"
        >
            <div className="grid min-h-dvh lg:grid-cols-[1fr_0.95fr]">

                {/* ================= FORM SIDE ================= */}
                <section className="relative z-10 flex min-h-dvh items-center justify-center px-5 py-10 sm:px-10 lg:px-14 xl:px-20">

                    <div className="w-full max-w-[470px]">

                        {/* Logo */}
                        <Link href="/" className="mb-9 inline-flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#62527A] text-white shadow-lg shadow-[#62527A]/15">
                                <Heart size={24} fill="white" />
                            </div>

                            <div>
                                <h1 className="text-[25px] font-black tracking-tight">
                                    مادر
                                </h1>
                                <p className="mt-0.5 text-[11px] text-[#96909C]">
                                    همراه سلامت مادر و کودک
                                </p>
                            </div>
                        </Link>

                        {/* Heading */}
                        <div className="mb-7">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EAE4F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#62527A]">
                                <Sparkles size={14} />
                                به خانواده مادر خوش آمدید
                            </div>

                            <h2 className="text-3xl font-black tracking-tight sm:text-[36px]">
                                حساب کاربری بسازید
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-[#89828F]">
                                برای دسترسی به امکانات مراقبتی و آموزشی مادر، حساب خود را ایجاد کنید.
                            </p>
                        </div>

                        {/* Google */}
                        <button
                            type="button"
                            onClick={handleGoogleSignup}
                            disabled={loading}
                            className="group flex w-full items-center justify-center gap-3 rounded-2xl border border-[#E8E3EB] bg-white px-5 py-3.5 text-sm font-bold text-[#302B36] transition-all duration-200 hover:border-[#AFA0C8] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true">
                                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.73 7.18l7.98 6.19c4.66-4.3 7.35-10.63 7.35-17.84z" />
                                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z" />
                                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.98-6.19c-2.21 1.49-5.05 2.37-7.92 2.37-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                            </svg>

                            ادامه با حساب گوگل
                        </button>

                        {/* Divider */}
                        <div className="my-6 flex items-center gap-4">
                            <div className="h-px flex-1 bg-[#EAE5EC]" />
                            <span className="text-[11px] font-medium text-[#A49DA9]">
                                یا با ایمیل ثبت‌نام کنید
                            </span>
                            <div className="h-px flex-1 bg-[#EAE5EC]" />
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* Name */}
                            <div>
                                <label htmlFor="fullName" className="mb-2 block text-xs font-bold text-[#514A58]">
                                    نام کامل
                                </label>

                                <div className="group relative">
                                    <UserRound
                                        size={18}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8] transition group-focus-within:text-[#62527A]"
                                    />

                                    <input
                                        id="fullName"
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        placeholder="نام و تخلص خود را وارد کنید"
                                        autoComplete="name"
                                        required
                                        disabled={loading}
                                        className="h-[52px] w-full rounded-2xl border border-[#EAE6ED] bg-white pr-12 pl-4 text-sm outline-none transition placeholder:text-[#B8B1BD] hover:border-[#D6CDDF] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10 disabled:opacity-60"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="mb-2 block text-xs font-bold text-[#514A58]">
                                    آدرس ایمیل
                                </label>

                                <div className="group relative">
                                    <Mail
                                        size={18}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8] transition group-focus-within:text-[#62527A]"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="example@email.com"
                                        autoComplete="email"
                                        required
                                        disabled={loading}
                                        className="h-[52px] w-full rounded-2xl border border-[#EAE6ED] bg-white pr-12 pl-4 text-left text-sm outline-none transition placeholder:text-[#B8B1BD] hover:border-[#D6CDDF] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10 disabled:opacity-60"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="mb-2 block text-xs font-bold text-[#514A58]">
                                    رمز عبور
                                </label>

                                <div className="group relative">
                                    <LockKeyhole
                                        size={18}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8] transition group-focus-within:text-[#62527A]"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="حداقل ۸ حرف وارد کنید"
                                        autoComplete="new-password"
                                        minLength={8}
                                        required
                                        disabled={loading}
                                        className="h-[52px] w-full rounded-2xl border border-[#EAE6ED] bg-white pr-12 pl-12 text-sm outline-none transition placeholder:text-[#B8B1BD] hover:border-[#D6CDDF] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10 disabled:opacity-60"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label="نمایش یا پنهان کردن رمز عبور"
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49DA9] transition hover:text-[#62527A]"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label htmlFor="confirmPassword" className="mb-2 block text-xs font-bold text-[#514A58]">
                                    تأیید رمز عبور
                                </label>

                                <div className="group relative">
                                    <LockKeyhole
                                        size={18}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8] transition group-focus-within:text-[#62527A]"
                                    />

                                    <input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="رمز عبور را دوباره وارد کنید"
                                        autoComplete="new-password"
                                        required
                                        disabled={loading}
                                        className="h-[52px] w-full rounded-2xl border border-[#EAE6ED] bg-white pr-12 pl-12 text-sm outline-none transition placeholder:text-[#B8B1BD] hover:border-[#D6CDDF] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10 disabled:opacity-60"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        aria-label="نمایش یا پنهان کردن تأیید رمز عبور"
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49DA9] transition hover:text-[#62527A]"
                                    >
                                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {/* Terms */}
                            <label className="flex cursor-pointer items-start gap-3 pt-1 text-xs leading-6 text-[#827B88]">
                                <input
                                    type="checkbox"
                                    checked={acceptedTerms}
                                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                                    disabled={loading}
                                    className="mt-1 h-4 w-4 shrink-0 accent-[#62527A]"
                                />

                                <span>
                                    با
                                    <Link href="/terms" className="mx-1 font-bold text-[#62527A] hover:underline">
                                        شرایط استفاده
                                    </Link>
                                    و
                                    <Link href="/privacy" className="mx-1 font-bold text-[#62527A] hover:underline">
                                        سیاست حفظ حریم خصوصی
                                    </Link>
                                    مادر موافق هستم.
                                </span>
                            </label>

                            {/* Message */}
                            {message && (
                                <div
                                    role="status"
                                    aria-live="polite"
                                    className={`rounded-xl border px-4 py-3 text-xs leading-6 ${messageType === "success"
                                            ? "border-[#9EB7A5]/50 bg-[#9EB7A5]/15 text-[#405E4A]"
                                            : "border-[#AFA0C8]/40 bg-[#F5F1F8] text-[#62527A]"
                                        }`}
                                >
                                    {message}
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="group flex h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-[#62527A] text-sm font-bold text-white shadow-lg shadow-[#62527A]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#514267] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <LoaderCircle size={19} className="animate-spin" />
                                        در حال ساخت حساب...
                                    </>
                                ) : (
                                    <>
                                        ایجاد حساب کاربری
                                        <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Login */}
                        <p className="mt-6 text-center text-sm text-[#89828F]">
                            قبلاً حساب ساخته‌اید؟
                            <Link
                                href="/auth/login"
                                className="mr-1 font-bold text-[#62527A] transition hover:text-[#AFA0C8]"
                            >
                                وارد شوید
                            </Link>
                        </p>

                        {/* Footer */}
                        <p className="mt-7 text-center text-[11px] text-[#B0AAB5]">
                            © {currentYear ?? 2026} مادر | تمام حقوق محفوظ است
                        </p>
                    </div>
                </section>

                {/* ================= VISUAL SIDE ================= */}
                <section className="relative hidden min-h-dvh overflow-hidden bg-[#62527A] lg:flex lg:flex-col lg:justify-between">

                    {/* Background */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(175,160,200,0.45),transparent_35%),linear-gradient(145deg,#62527A_0%,#514267_100%)]" />

                    <div className="absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full border border-white/10" />
                    <div className="absolute -right-20 -top-20 h-[320px] w-[320px] rounded-full border border-white/10" />
                    <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full border border-white/10" />

                    {/* Top */}
                    <div className="relative z-10 flex items-center justify-between p-10 xl:p-14">
                        <div className="flex items-center gap-2 text-sm font-semibold text-white">
                            <Heart size={18} fill="white" />
                            مادر
                        </div>

                        <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white/80 backdrop-blur-md">
                            سلامت مادر، آینده کودک
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="relative z-10 mx-auto w-full max-w-xl px-10 pb-10 xl:px-16">

                        {/* Floating Cards */}
                        <div className="relative mb-12 flex h-[270px] items-center justify-center">

                            <div className="absolute right-6 top-5 flex h-16 w-16 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-white shadow-xl backdrop-blur-xl">
                                <HeartPulse size={30} />
                            </div>

                            <div className="absolute bottom-4 left-8 flex h-16 w-16 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-white shadow-xl backdrop-blur-xl">
                                <Baby size={30} />
                            </div>

                            <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl">
                                <div className="absolute inset-4 rounded-full border border-white/20" />
                                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white text-[#62527A] shadow-xl">
                                    <Heart size={55} fill="#62527A" />
                                </div>
                            </div>

                            <div className="absolute left-10 top-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9EB7A5] text-white shadow-lg">
                                <Flower2 size={24} />
                            </div>

                            <div className="absolute bottom-2 right-16 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-xs text-white shadow-lg backdrop-blur-xl">
                                مراقبت با آگاهی آغاز می‌شود
                            </div>
                        </div>

                        <div className="max-w-lg">
                            <span className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D9D0E5]">
                                <Sparkles size={17} />
                                همراه شما در مسیر مادری
                            </span>

                            <h2 className="text-4xl font-black leading-[1.7] text-white xl:text-[48px]">
                                هر مرحله از مادری،
                                <br />
                                با آگاهی زیباتر است.
                            </h2>

                            <p className="mt-5 text-sm leading-9 text-white/70 xl:text-base">
                                در مادر، اطلاعات و ابزارهای آموزشی سلامت را در یک فضای امن و ساده در اختیار خواهید داشت؛ برای مراقبت بهتر از خود و کودک‌تان.
                            </p>

                            <div className="mt-9 space-y-5">
                                {[
                                    "آموزش و آگاهی درباره سلامت مادر و کودک",
                                    "راهنمایی‌های دوران بارداری",
                                    "ابزارهای کاربردی برای مراقبت روزانه",
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-3 text-sm text-white/90">
                                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#9EB7A5]/20 text-[#BBD5C2]">
                                            <CheckCircle2 size={15} />
                                        </span>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom */}
                    <div className="relative z-10 flex items-center justify-between border-t border-white/15 px-10 py-7 xl:px-14">
                        <div className="flex items-center gap-2 text-xs text-white/60">
                            <ShieldCheck size={17} />
                            همراه آگاهی و سلامت مادر و کودک
                        </div>

                        <Link
                            href="/"
                            className="flex items-center gap-2 text-xs font-semibold text-white/80 transition hover:text-white"
                        >
                            بازگشت به صفحه اصلی
                            <ArrowUpLeft size={15} />
                        </Link>
                    </div>
                </section>
            </div>
        </main>
    );
}
