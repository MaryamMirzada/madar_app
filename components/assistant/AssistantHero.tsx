
import Link from "next/link";
import {
    ArrowLeft,
    HeartPulse,
    Sparkles,
    ShieldCheck,
} from "lucide-react";

export default function AssistantHero() {
    return (
        <section
            dir="rtl"
            className="relative overflow-hidden bg-[#FBF9F6] px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
        >
            {/* Background Decorations */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#AFA0C8]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#9EB7A5]/15 blur-3xl" />

            <div className="relative mx-auto max-w-7xl">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

                    {/* Hero Content */}
                    <div className="max-w-2xl">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/35 bg-white px-4 py-2 text-xs font-bold text-[#62527A] shadow-sm">
                            <Sparkles size={16} />
                            دستیار هوشمند مادر
                        </div>

                        <h1 className="text-3xl font-black leading-[1.8] text-[#302B36] sm:text-4xl lg:text-5xl">
                            پاسخ پرسش‌های صحی شما،
                            <span className="block text-[#62527A]">
                                با آگاهی و اطمینان بیشتر
                            </span>
                        </h1>

                        <p className="mt-5 max-w-xl text-sm leading-8 text-[#302B36]/65 sm:text-base">
                            درباره دوران بارداری، تغذیه، ولادت، شیردهی و
                            مراقبت از نوزاد سؤال کنید و معلومات آموزشی
                            دریافت نمایید. مادر در مسیر آگاهی و مراقبت
                            بهتر همراه شما است.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link
                                href="#assistant-chat"
                                className="inline-flex items-center gap-3 rounded-xl bg-[#62527A] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#62527A]/15 transition hover:-translate-y-0.5 hover:bg-[#514265]"
                            >
                                شروع گفت‌وگو
                                <ArrowLeft size={18} />
                            </Link>

                            <div className="flex items-center gap-2 rounded-xl border border-[#AFA0C8]/30 bg-white px-4 py-3.5 text-xs font-semibold text-[#62527A]">
                                <ShieldCheck size={17} />
                                راهنمایی آموزشی
                            </div>
                        </div>

                        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#302B36]/55">
                            <span className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-[#9EB7A5]" />
                                پاسخ به پرسش‌های شما
                            </span>

                            <span className="flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-[#9EB7A5]" />
                                آموزش سلامت مادر و کودک
                            </span>
                        </div>
                    </div>

                    {/* Hero Illustration */}
                    <div className="relative mx-auto w-full max-w-[500px]">
                        <div className="absolute inset-8 rounded-full bg-[#AFA0C8]/20 blur-3xl" />

                        <div className="relative overflow-hidden rounded-[36px] border border-[#AFA0C8]/25 bg-white p-7 shadow-[0_20px_60px_rgba(48,43,54,0.07)] sm:p-10">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#62527A] text-white">
                                        <HeartPulse size={25} />
                                    </div>

                                    <div>
                                        <h2 className="text-sm font-extrabold text-[#302B36]">
                                            دستیار مادر
                                        </h2>
                                        <p className="mt-1 text-[11px] text-[#302B36]/45">
                                            همراه سلامت شما
                                        </p>
                                    </div>
                                </div>

                                <span className="flex items-center gap-1.5 rounded-full bg-[#9EB7A5]/15 px-3 py-1.5 text-[10px] font-bold text-[#587360]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#9EB7A5]" />
                                    آماده پاسخ‌گویی
                                </span>
                            </div>

                            <div className="mt-9 rounded-2xl rounded-tr-sm bg-[#62527A]/10 p-4">
                                <p className="text-xs leading-7 text-[#302B36]">
                                    در دوران بارداری چه مراقبت‌هایی
                                    برای سلامت مادر ضروری است؟
                                </p>
                            </div>

                            <div className="mt-4 flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#62527A] text-white">
                                    <HeartPulse size={18} />
                                </div>

                                <div className="rounded-2xl rounded-tl-sm border border-[#AFA0C8]/20 bg-[#FBF9F6] p-4">
                                    <p className="text-xs font-bold text-[#62527A]">
                                        پاسخ دستیار مادر
                                    </p>
                                    <p className="mt-2 text-xs leading-7 text-[#302B36]/70">
                                        مراقبت منظم دوران بارداری،
                                        تغذیه مناسب و مراجعه به کارکنان
                                        صحی برای بررسی سلامت مادر و
                                        کودک اهمیت زیادی دارد.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-7 flex items-center gap-2 border-t border-[#AFA0C8]/20 pt-5 text-[11px] text-[#302B36]/45">
                                <ShieldCheck size={15} className="text-[#9EB7A5]" />
                                معلومات آموزشی برای آگاهی بیشتر
                            </div>
                        </div>

                        {/* Floating Icon */}
                        <div className="absolute -left-4 top-1/3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#AFA0C8]/25 bg-white text-[#62527A] shadow-lg sm:-left-6">
                            <Sparkles size={25} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
