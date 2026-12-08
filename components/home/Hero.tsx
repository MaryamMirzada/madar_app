
import Link from "next/link";
import {
    ArrowLeft,
    ArrowUpLeft,
    Heart,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

export default function Hero() {
    return (
        <section className="relative isolate min-h-[680px] overflow-hidden bg-[#302B36] sm:min-h-[720px] lg:min-h-[760px]">

            {/* Background Video */}
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/pregnant_mom.svg"
                className="absolute inset-0 -z-30 h-full w-full object-cover"
            >
                <source
                    src="/videos/madar_hero.mp4"
                    type="video/mp4"
                />
                مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
            </video>

            {/* Main Gradient Overlay: Dark Right, Light Left */}
            <div className="absolute inset-0 -z-20 bg-gradient-to-l from-[#302B36]/90 via-[#302B36]/45 to-[#302B36]/10" />

            {/* Bottom Overlay */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#302B36]/10 via-transparent to-[#302B36]/35" />

            {/* Hero Content */}
            <div
                dir="rtl"
                className="relative mx-auto flex min-h-[680px] max-w-[1320px] items-center px-6 py-20 sm:min-h-[720px] sm:px-10 lg:min-h-[760px] lg:px-14"
            >
                <div className="flex w-full flex-col items-start text-right lg:max-w-[650px]">

                    {/* Intro Badge */}
                    <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                        <Sparkles
                            size={16}
                            className="text-[#D8CBE8]"
                        />
                        <span className="text-xs font-semibold text-white/90 sm:text-sm">
                            همراه آگاهی و سلامت مادر و کودک
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="max-w-[620px] text-[36px] font-extrabold leading-[1.5] tracking-tight text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.25)] sm:text-[44px] md:text-[52px] lg:text-[58px]">
                        هر قدم از مادر شدن،
                        <span className="mt-1 block text-[#D8CBE8]">
                            با آگاهی زیباتر است.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-4 max-w-[550px] text-[15px] font-medium leading-[2.3] text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:text-base lg:text-[17px]">
                        مادر همراه آگاه شما در مسیر سلامت و مادر شدن است.
                        از دوران بارداری و آمادگی برای زایمان تا شیردهی
                        و مراقبت از طفل، معلومات آموزشی و ابزارهای
                        کاربردی را در کنار شما فراهم می‌کنیم.
                    </p>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">

                        <Link
                            href="/services"
                            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#62527A] px-7 py-4 text-sm font-bold text-white shadow-[0_8px_25px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#514265] hover:shadow-[0_12px_25px_rgba(0,0,0,0.18)] sm:text-base"
                        >
                            با مادر آشنا شوید

                            <ArrowLeft
                                size={19}
                                className="transition-transform duration-300 group-hover:-translate-x-1"
                            />
                        </Link>

                        <Link
                            href="/articles"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/50 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white/20 sm:text-base"
                        >
                            مقالات آموزشی

                            <ArrowUpLeft size={18} />
                        </Link>
                    </div>

                    {/* Features */}
                    <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/25 pt-5">

                        <div className="flex items-center gap-2.5">
                            <ShieldCheck
                                size={20}
                                className="text-[#C4D7C8]"
                            />
                            <span className="text-sm font-medium text-white/90">
                                محتوای آموزشی
                            </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                            <Heart
                                size={20}
                                className="text-[#D8CBE8]"
                            />
                            <span className="text-sm font-medium text-white/90">
                                همراه مادر و کودک
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Brand Line */}
            <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#9EB7A5]/70 via-[#AFA0C8] to-[#62527A]" />

        </section>
    );
}
