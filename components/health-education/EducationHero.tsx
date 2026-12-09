
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, GraduationCap, Play } from "lucide-react";
import woman_img from '../../public/images/woman_img.jpg'

export default function EducationHero() {
    return (
        <section
            dir="rtl"
            className="relative flex min-h-[480px] items-center overflow-hidden bg-[#302B36] sm:min-h-[550px] lg:min-h-[600px]"
        >
            {/* Background Image */}
            <Image
                src={woman_img}
                alt="آموزش سلامت مادر و کودک"
                fill
                priority
                sizes="100vw"
                className="object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-l from-[#302B36]/90 via-[#302B36]/65 to-[#302B36]/20" />

            {/* Content */}
            <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
                <div className="max-w-[650px]">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm">
                        <GraduationCap size={18} />
                        مرکز آموزش ویدیویی مادر
                    </div>

                    <h1 className="text-3xl font-black leading-[1.7] text-white sm:text-4xl lg:text-5xl">
                        آگاهی امروز،
                        <span className="block text-[#D4C5E8]">
                            مراقبت بهتر فردا
                        </span>
                    </h1>

                    <p className="mt-5 max-w-[540px] text-sm leading-8 text-white/85 sm:text-base">
                        با آموزش‌های ویدیویی درباره دوران بارداری، زایمان،
                        تغذیه، شیردهی و مراقبت از نوزاد آشنا شوید.
                        قدم‌به‌قدم برای سلامت خود و کودکتان بیشتر بیاموزید.
                    </p>

                    {/* Buttons */}
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                            href="#video-library"
                            className="inline-flex items-center gap-3 rounded-xl bg-[#62527A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#514265]"
                        >
                            شروع یادگیری
                            <ArrowLeft size={18} />
                        </Link>

                        <Link
                            href="#video-library"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#D4C5E8]"
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50">
                                <Play size={15} fill="currentColor" />
                            </span>
                            مشاهده آموزش‌ها
                        </Link>
                    </div>

                </div>
            </div>

            {/* Bottom Decoration */}
            <div className="absolute bottom-0 right-0 left-0 h-1 bg-[#62527A]" />
        </section>
    );
}
