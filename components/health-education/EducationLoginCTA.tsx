
import Link from "next/link";
import {
    HeartHandshake,
    BookOpen,
    Bell,
    UserRound,
    ArrowLeft,
    ShieldCheck,
} from "lucide-react";

export default function EducationLoginCTA() {
    return (
        <section dir="rtl" className="px-5 py-12 sm:px-8 lg:py-16">
            <div className="mx-auto max-w-6xl">
                <div className="relative overflow-hidden rounded-[28px] bg-[#62527A] px-6 py-9 shadow-xl sm:px-10 lg:px-14 lg:py-12">

                    <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">

                        {/* Text Content */}
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white">
                                <HeartHandshake size={18} />
                                همراه سلامت شما
                            </div>

                            <h2 className="max-w-xl text-2xl font-extrabold leading-[1.8] text-white sm:text-3xl lg:text-4xl">
                                مراقبت بیشتر از خود را آغاز کنید
                            </h2>

                            <p className="mt-5 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
                                برای دریافت آموزش‌های بیشتر، مراقبت آگاهانه‌تر
                                و دسترسی به امکانات شخصی‌سازی‌شده، وارد حساب
                                کاربری خود شوید و در مسیر سلامت خود آگاهانه‌تر
                                قدم بردارید.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href="/auth/login"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#62527A] transition hover:bg-[#FBF9F6] hover:shadow-lg"
                                >
                                    ورود به حساب کاربری
                                    <ArrowLeft size={17} />
                                </Link>

                                <Link
                                    href="/auth/signup"
                                    className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                                >
                                    ایجاد حساب جدید
                                </Link>
                            </div>

                            <div className="mt-5 flex items-center gap-2 text-xs text-white/65">
                                <ShieldCheck size={16} />
                                اطلاعات حساب شما باید به‌صورت امن محافظت شود.
                            </div>
                        </div>

                        {/* Features */}
                        <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm sm:p-7">
                            <h3 className="mb-6 text-lg font-bold text-white">
                                با ورود به مادر:
                            </h3>

                            <div className="space-y-5">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                                        <BookOpen size={21} />
                                    </div>
                                    <p className="text-sm leading-7 text-white/90">
                                        به آموزش‌های تکمیلی سلامت مادر و کودک دسترسی داشته باشید.
                                    </p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                                        <Bell size={21} />
                                    </div>
                                    <p className="text-sm leading-7 text-white/90">
                                        یادآوری‌ها و مراقبت‌های مورد نیاز خود را مدیریت کنید.
                                    </p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                                        <UserRound size={21} />
                                    </div>
                                    <p className="text-sm leading-7 text-white/90">
                                        اطلاعات و امکانات حساب کاربری خود را در یک مکان داشته باشید.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-7 rounded-xl bg-[#9EB7A5]/20 px-4 py-3 text-center text-sm text-white">
                                آگاهی امروز، مراقبت بهتر فردا
                            </div>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10" />
                </div>
            </div>
        </section>
    );
}
