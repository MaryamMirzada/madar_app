
import {
    Smartphone,
    Sparkles,
    Bell,
    Heart,
    ArrowLeft,
} from "lucide-react";

export default function ComingSoonApp() {
    return (
        <section dir="rtl" className="bg-[#FBF9F6] px-5 py-16 sm:py-20">
            <div className="mx-auto max-w-[1150px]">
                <div className="relative overflow-hidden rounded-[32px] bg-[#302B36] px-6 py-12 sm:px-12 lg:px-16 lg:py-14">

                    {/* Background decorations */}
                    <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#AFA0C8]/20 blur-[90px]" />
                    <div className="pointer-events-none absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-[#9EB7A5]/15 blur-[90px]" />

                    <div className="relative grid items-center gap-12 lg:grid-cols-2">

                        {/* Text */}
                        <div className="text-center lg:text-right">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/30 bg-white/10 px-4 py-2 text-[#D7CBE8]">
                                <Sparkles size={16} />
                                <span className="text-xs font-bold">
                                    به‌زودی در دسترس شما
                                </span>
                            </div>

                            <h2 className="text-3xl font-black leading-[1.7] text-white sm:text-4xl lg:text-[46px]">
                                اپلیکیشن
                                <span className="block text-[#C6B5E0]">
                                    مادر به‌زودی!
                                </span>
                            </h2>

                            <p className="mx-auto mt-5 max-w-[520px] text-sm leading-[2.5] text-white/65 sm:text-base lg:mx-0">
                                تجربه‌ای آسان‌تر برای مراقبت از سلامت مادر و
                                کودک در هر زمان و هر مکان. اپلیکیشن مادر
                                به‌زودی با امکانات آموزشی و مراقبتی در
                                دسترس شما قرار می‌گیرد.
                            </p>

                            {/* Features */}
                            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-xs text-white/85">
                                    <Heart size={16} className="text-[#C6B5E0]" />
                                    مراقبت از مادر
                                </div>

                                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-xs text-white/85">
                                    <Bell size={16} className="text-[#9EB7A5]" />
                                    یادآوری‌های صحی
                                </div>

                                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-xs text-white/85">
                                    <Smartphone size={16} className="text-[#C6B5E0]" />
                                    دسترسی آسان
                                </div>
                            </div>

                            <div className="mt-9">
                                <span className="inline-flex cursor-default items-center gap-3 rounded-xl bg-[#AFA0C8] px-6 py-3.5 text-sm font-bold text-[#302B36]">
                                    به‌زودی منتشر می‌شود
                                    <ArrowLeft size={17} />
                                </span>
                            </div>
                        </div>

                        {/* App illustration */}
                        <div className="relative mx-auto flex w-full max-w-[350px] items-center justify-center">
                            <div className="absolute h-64 w-64 rounded-full border border-white/10 sm:h-80 sm:w-80" />
                            <div className="absolute h-52 w-52 rounded-full border border-white/10 sm:h-64 sm:w-64" />

                            <div className="relative w-[220px] rounded-[34px] border-[6px] border-[#AFA0C8]/50 bg-[#FBF9F6] p-3 shadow-2xl sm:w-[245px]">
                                <div className="mx-auto mb-5 h-1.5 w-14 rounded-full bg-[#302B36]/20" />

                                <div className="flex flex-col items-center py-5">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-[22px] bg-[#62527A] text-white shadow-lg shadow-[#62527A]/20">
                                        <Heart size={32} fill="currentColor" />
                                    </div>

                                    <h3 className="mt-4 text-xl font-black text-[#302B36]">
                                        مادر
                                    </h3>

                                    <p className="mt-2 text-xs text-[#62527A]">
                                        همراه مادر و کودک
                                    </p>
                                </div>

                                <div className="space-y-3 pb-5">
                                    <div className="rounded-xl bg-[#AFA0C8]/20 p-3">
                                        <div className="mb-2 h-2 w-20 rounded-full bg-[#62527A]/50" />
                                        <div className="h-2 w-full rounded-full bg-[#62527A]/15" />
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="flex h-16 items-center justify-center rounded-xl bg-[#9EB7A5]/25 text-[#55715D]">
                                            <Heart size={23} />
                                        </div>
                                        <div className="flex h-16 items-center justify-center rounded-xl bg-[#AFA0C8]/20 text-[#62527A]">
                                            <BabyIcon />
                                        </div>
                                    </div>

                                    <div className="rounded-xl bg-[#62527A] py-3 text-center text-xs font-bold text-white">
                                        به‌زودی...
                                    </div>
                                </div>
                            </div>

                            {/* Floating icons */}
                            <div className="absolute -right-2 top-12 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9EB7A5] text-white shadow-lg sm:right-0">
                                <Bell size={21} />
                            </div>

                            <div className="absolute -bottom-2 -left-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#AFA0C8] text-white shadow-lg sm:left-0">
                                <Sparkles size={21} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function BabyIcon() {
    return <Heart size={23} />;
}
