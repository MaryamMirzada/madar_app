
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MotherChildSticker from "@/components/MotherChildSticker";

import {
    Eye,
    EyeOff,
    Heart,
    Mail,
    LockKeyhole,
    ArrowLeft,
    ShieldCheck,
    Sparkles,
    LoaderCircle,
    CheckCircle2,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState<"error" | "success">("error");

    const [loading, setLoading] = useState(false);
    const [currentYear, setCurrentYear] = useState<number | null>(null);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    // Email Login
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (loading) return;

        setMessage("");

        const cleanEmail = email.trim().toLowerCase();

        if (!cleanEmail || !password) {
            setMessageType("error");
            setMessage("لطفاً ایمیل و رمز عبور خود را وارد کنید.");
            return;
        }

        setLoading(true);

        try {
            const supabase = createClient();

            const { error } = await supabase.auth.signInWithPassword({
                email: cleanEmail,
                password,
            });

            if (error) {
                setMessageType("error");

                if (
                    error.message.toLowerCase().includes("invalid login credentials")
                ) {
                    setMessage("ایمیل یا رمز عبور نادرست است. لطفاً دوباره بررسی کنید.");
                } else if (
                    error.message.toLowerCase().includes("email not confirmed")
                ) {
                    setMessage("ایمیل شما هنوز تأیید نشده است. لطفاً ایمیل خود را بررسی کنید.");
                } else {
                    setMessage("ورود انجام نشد. لطفاً دوباره تلاش کنید.");
                }

                return;
            }

            setMessageType("success");
            setMessage("ورود موفقانه انجام شد. در حال انتقال به داشبورد...");

            router.replace("/dashboard");
            router.refresh();

        } catch (error) {
            console.error("Login error:", error);

            setMessageType("error");
            setMessage("ارتباط با سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کنید.");

        } finally {
            setLoading(false);
        }
    };

    // Google Login
    const handleGoogleLogin = async () => {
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
                setMessage("ورود با گوگل انجام نشد. لطفاً دوباره تلاش کنید.");
                setLoading(false);
            }

        } catch (error) {
            console.error("Google login error:", error);

            setMessageType("error");
            setMessage("اتصال به گوگل برقرار نشد. لطفاً دوباره تلاش کنید.");
            setLoading(false);
        }
    };

    return (
        <main
            dir="rtl"
            className="min-h-dvh w-full overflow-hidden bg-[#FBF9F6] text-[#302B36]"
        >
            <div className="grid min-h-dvh lg:grid-cols-[0.95fr_1.05fr]">

                {/* ================= LOGIN FORM ================= */}

                <section className="relative z-10 flex min-h-dvh items-center justify-center px-5 py-10 sm:px-10 lg:px-14 xl:px-20">

                    <div className="w-full max-w-[460px]">

                        {/* Logo */}

                        <Link
                            href="/"
                            className="mb-10 inline-flex items-center gap-3"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#62527A] text-white shadow-lg shadow-[#62527A]/15">
                                <Heart size={24} fill="white" />
                            </div>

                            <div>
                                <h1 className="text-[25px] font-black tracking-tight text-[#302B36]">
                                    مادر
                                </h1>

                                <p className="mt-0.5 text-[11px] text-[#96909C]">
                                    همراه سلامت مادر و کودک
                                </p>
                            </div>
                        </Link>

                        {/* Heading */}

                        <div className="mb-8">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EAE4F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#62527A]">
                                <Sparkles size={14} />
                                خوش آمدید
                            </div>

                            <h2 className="text-3xl font-black tracking-tight sm:text-[36px]">
                                دوباره به مادر بپیوندید
                            </h2>

                            <p className="mt-3 text-sm leading-8 text-[#89828F]">
                                برای ادامه مسیر آگاهی و مراقبت از سلامت خود و فرزندتان،
                                وارد حساب کاربری خود شوید.
                            </p>
                        </div>

                        {/* Google Login */}

                        <button
                            type="button"
                            onClick={handleGoogleLogin}
                            disabled={loading}
                            className="group flex h-[54px] w-full items-center justify-center gap-3 rounded-2xl border border-[#E8E3EB] bg-white px-5 text-sm font-bold text-[#302B36] transition-all duration-200 hover:border-[#AFA0C8] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <svg
                                width="19"
                                height="19"
                                viewBox="0 0 48 48"
                                aria-hidden="true"
                            >
                                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.73 7.18l7.98 6.19c4.66-4.3 7.35-10.63 7.35-17.84z" />
                                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z" />
                                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.98-6.19c-2.21 1.49-5.05 2.37-7.92 2.37-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                            </svg>

                            ادامه با حساب گوگل
                        </button>

                        {/* Divider */}

                        <div className="my-7 flex items-center gap-4">
                            <div className="h-px flex-1 bg-[#EAE5EC]" />

                            <span className="text-[11px] font-medium text-[#A49DA9]">
                                یا با ایمیل وارد شوید
                            </span>

                            <div className="h-px flex-1 bg-[#EAE5EC]" />
                        </div>

                        {/* Login Form */}

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Email */}

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-xs font-bold text-[#514A58]"
                                >
                                    آدرس ایمیل
                                </label>

                                <div className="group relative">
                                    <Mail
                                        size={19}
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
                                        className="h-[54px] w-full rounded-2xl border border-[#EAE6ED] bg-white pr-12 pl-4 text-left text-sm text-[#302B36] outline-none transition placeholder:text-[#B8B1BD] hover:border-[#D6CDDF] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10 disabled:opacity-60"
                                    />
                                </div>
                            </div>

                            {/* Password */}

                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label
                                        htmlFor="password"
                                        className="text-xs font-bold text-[#514A58]"
                                    >
                                        رمز عبور
                                    </label>

                                    <Link
                                        href="/auth/forgot_password"
                                        className="text-[11px] font-semibold text-[#62527A] transition hover:text-[#AFA0C8]"
                                    >
                                        رمز عبور را فراموش کرده‌اید؟
                                    </Link>
                                </div>

                                <div className="group relative">
                                    <LockKeyhole
                                        size={19}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8] transition group-focus-within:text-[#62527A]"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="رمز عبور خود را وارد کنید"
                                        autoComplete="current-password"
                                        required
                                        disabled={loading}
                                        className="h-[54px] w-full rounded-2xl border border-[#EAE6ED] bg-white pr-12 pl-12 text-sm text-[#302B36] outline-none transition placeholder:text-[#B8B1BD] hover:border-[#D6CDDF] focus:border-[#62527A] focus:ring-4 focus:ring-[#62527A]/10 disabled:opacity-60"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label="نمایش یا پنهان کردن رمز عبور"
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A49DA9] transition hover:text-[#62527A]"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me */}

                            <div className="flex items-center justify-between pt-1">
                                <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[#625D68]">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        disabled={loading}
                                        className="h-4 w-4 rounded accent-[#62527A]"
                                    />

                                    مرا به یاد داشته باش
                                </label>

                                <span className="flex items-center gap-1.5 text-[11px] text-[#96909C]">
                                    <ShieldCheck size={15} className="text-[#9EB7A5]" />
                                    ورود امن
                                </span>
                            </div>

                            {/* Message */}

                            {message && (
                                <div
                                    role="status"
                                    aria-live="polite"
                                    className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-xs leading-6 ${messageType === "success"
                                            ? "border-[#9EB7A5]/50 bg-[#9EB7A5]/15 text-[#405E4A]"
                                            : "border-[#AFA0C8]/40 bg-[#F5F1F8] text-[#62527A]"
                                        }`}
                                >
                                    {messageType === "success" ? (
                                        <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                                    ) : (
                                        <ShieldCheck size={17} className="mt-0.5 shrink-0" />
                                    )}

                                    <span>{message}</span>
                                </div>
                            )}

                            {/* Submit */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="group flex h-[56px] w-full items-center justify-center gap-3 rounded-2xl bg-[#62527A] text-sm font-bold text-white shadow-lg shadow-[#62527A]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#514267] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <LoaderCircle size={19} className="animate-spin" />
                                        در حال ورود...
                                    </>
                                ) : (
                                    <>
                                        ورود به حساب کاربری

                                        <ArrowLeft
                                            size={18}
                                            className="transition-transform group-hover:-translate-x-1"
                                        />
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Signup */}

                        <div className="mt-7 rounded-2xl border border-[#EAE6ED] bg-white px-4 py-4 text-center">
                            <p className="text-xs text-[#89828F]">
                                هنوز حساب کاربری ندارید؟
                            </p>

                            <Link
                                href="/auth/signup"
                                className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#62527A] transition hover:text-[#AFA0C8]"
                            >
                                ایجاد حساب کاربری
                                <ArrowLeft size={15} />
                            </Link>
                        </div>

                        {/* Footer */}

                        <div className="mt-7 flex items-center justify-center gap-2 text-[11px] text-[#B0AAB5]">
                            <ShieldCheck size={14} />
                            © {currentYear ?? 2026} مادر | تمام حقوق محفوظ است
                        </div>
                    </div>
                </section>

                {/* ================= IMAGE SECTION ================= */}


                {/* ================= MOTHER & CHILD SECTION ================= */}

                <section className="relative hidden min-h-dvh overflow-hidden bg-[#62527A] lg:flex lg:items-center lg:justify-center">

                    {/* Background glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#8978A2_0%,#62527A_48%,#493D5B_100%)]" />

                    {/* Decorative circles */}
                    <div className="absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full border border-white/10" />
                    <div className="absolute -right-12 -top-12 h-[290px] w-[290px] rounded-full border border-white/10" />
                    <div className="absolute -bottom-36 -left-32 h-[480px] w-[480px] rounded-full border border-white/10" />

                    {/* Small decorative dots */}
                    <div className="absolute left-[18%] top-[22%] h-3 w-3 rounded-full bg-[#E9C8E8]" />
                    <div className="absolute right-[20%] top-[35%] h-2 w-2 rounded-full bg-white/70" />
                    <div className="absolute bottom-[32%] left-[22%] h-2.5 w-2.5 rounded-full bg-[#AFA0C8]" />

                    {/* Top brand */}
                    <div className="absolute right-8 top-8 z-20 flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-semibold text-white backdrop-blur-xl xl:right-12 xl:top-12">
                        <Heart size={17} fill="#E9C8E8" stroke="#E9C8E8" />
                        سلامت مادر، آینده کودک
                    </div>

                    {/* Main illustration */}
                    <div className="relative z-10 flex w-full flex-col items-center justify-center px-8 pb-20 pt-24">

                        <div className="relative flex w-full max-w-[480px] items-center justify-center">

                            {/* Soft illustration background */}
                            <div className="absolute h-[350px] w-[350px] rounded-full bg-white/[0.07] blur-2xl" />

                            <div className="relative z-10 w-full">
                                <MotherChildSticker />
                            </div>

                        </div>

                        {/* Text */}
                        <div className="mt-3 max-w-[490px] text-center">

                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md">
                                <Sparkles size={14} />
                                همراه شما در مسیر مادری
                            </div>

                            <h2 className="text-3xl font-black leading-[1.8] text-white xl:text-[38px]">
                                عشق مادر،
                                <span className="text-[#E9C8E8]"> دنیای کودک</span>
                            </h2>

                            <p className="mx-auto mt-3 max-w-[420px] text-sm leading-8 text-white/75">
                                از نخستین روزهای بارداری تا رشد و پرورش کودک؛
                                در هر قدم با آگاهی، مراقبت و اطمینان در کنار شما هستیم.
                            </p>

                        </div>

                    </div>

                    {/* Bottom note */}
                    <div className="absolute bottom-6 left-8 right-8 z-20 flex items-center justify-center gap-2 text-[11px] text-white/60">
                        <ShieldCheck size={15} />
                        مادر؛ همراه سلامت مادر و کودک
                    </div>

                </section>

            </div>
        </main>
    );
}
