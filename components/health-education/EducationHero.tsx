
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    Play,
    GraduationCap,
    HeartPulse,
    BookOpen,
    Sparkles,
} from "lucide-react";

export default function EducationHero() {
    return (
        <section
            dir="rtl"
            className="relative overflow-hidden bg-[#FBF9F6] px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14"
        >
            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#AFA0C8]/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#9EB7A5]/10 blur-3xl" />

            <div className="relative mx-auto max-w-[1250px]">

                {/* Main Hero */}
                <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">

                    {/* Content */}
                    <div className="order-2 lg:order-1">

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/30 bg-white px-4 py-2 text-xs font-bold text-[#62527A] shadow-sm">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#62527A]/10">
                                <GraduationCap size={16} />
                            </span>
                            مرکز آموزش ویدیویی مادر
                        </div>

                        <h1 className="max-w-[570px] text-[30px] font-black leading-[1.7] tracking-tight text-[#302B36] sm:text-4xl lg:text-[46px]">
                            آگاهی امروز،
                            <span className="block text-[#62527A]">
                                مراقبت بهتر فردا
                            </span>
                        </h1>

                        <p className="mt-5 max-w-[490px] text-sm leading-8 text-[#827B88] sm:text-base">
                            با آموزش‌های ویدیویی معتبر درباره دوران بارداری،
                            زایمان، تغذیه، شیردهی و مراقبت از نوزاد آشنا شوید.
                            قدم‌به‌قدم یاد بگیرید چگونه از سلامت خود و کودکتان
                            بهتر مراقبت کنید.
                        </p>

                        {/* Features */}
                        <div className="mt-7 flex flex-wrap gap-3">
                            <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-[#62527A] shadow-sm ring-1 ring-[#AFA0C8]/15">
                                <BookOpen size={16} />
                                آموزش‌های کاربردی
                            </div>

                            <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-[#62527A] shadow-sm ring-1 ring-[#AFA0C8]/15">
                                <HeartPulse size={16} />
                                سلامت مادر و کودک
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="mt-8 flex flex-wrap items-center gap-4">
                            <Link
                                href="#video-library"
                                className="group inline-flex items-center gap-3 rounded-xl bg-[#62527A] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#62527A]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#514265]"
                            >
                                شروع یادگیری
                                <ArrowLeft
                                    size={18}
                                    className="transition-transform group-hover:-translate-x-1"
                                />
                            </Link>

                            <div className="flex items-center gap-2 text-xs text-[#827B88]">
                                <Sparkles size={16} className="text-[#AFA0C8]" />
                                یادگیری آسان و گام‌به‌گام
                            </div>
                        </div>
                    </div>

                    {/* Visual */}
                    <div className="relative order-1 mx-auto w-full max-w-[620px] lg:order-2">

                        {/* Decorative Shape */}
                        <div className="absolute -right-4 -top-4 h-28 w-28 rounded-[30px] border border-[#AFA0C8]/35 sm:-right-6 sm:-top-6 sm:h-36 sm:w-36" />

                        <div className="relative overflow-hidden rounded-[30px] bg-[#EAE5EC] shadow-[0_22px_55px_rgba(48,43,54,0.12)]">
                            <div className="relative aspect-[5/4]">
                                <Image
                                    src="/images/education-hero.jpg"
                                    alt="آموزش سلامت مادر و کودک"
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 55vw"
                                    className="object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#302B36]/35 via-transparent to-transparent" />

                                {/* Play Button */}
                                <a
                                    href="#video-library"
                                    aria-label="مشاهده آموزش‌های ویدیویی"
                                    className="absolute inset-0 flex items-center justify-center"
                                >
                                    <span className="flex h-[70px] w-[70px] items-center justify-center rounded-full border border-white/70 bg-white/90 text-[#62527A] shadow-2xl backdrop-blur-sm transition duration-300 hover:scale-110">
                                        <Play
                                            size={27}
                                            fill="currentColor"
                                            className="mr-1"
                                        />
                                    </span>
                                </a>

                                {/* Image Caption */}
                                <div className="absolute bottom-5 right-5 left-5 flex items-center justify-between gap-3 text-white">
                                    <div>
                                        <p className="text-sm font-extrabold">
                                            آموزش برای زندگی سالم‌تر
                                        </p>
                                        <p className="mt-1 text-[11px] text-white/80">
                                            همراه مادر از بارداری تا مراقبت از کودک
                                        </p>
                                    </div>

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/15 backdrop-blur-md">
                                        <HeartPulse size={21} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Information Card */}
                        <div className="absolute -bottom-6 -left-2 flex items-center gap-3 rounded-2xl border border-[#AFA0C8]/20 bg-white p-3.5 shadow-[0_12px_35px_rgba(48,43,54,0.10)] sm:-left-5 sm:p-4">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#9EB7A5]/20 text-[#587360]">
                                <GraduationCap size={22} />
                            </div>

                            <div>
                                <p className="text-xs font-extrabold text-[#302B36]">
                                    یادگیری آگاهانه
                                </p>
                                <p className="mt-1 text-[10px] text-[#827B88]">
                                    برای مادر و کودک
                                </p>
                            </div>
                        </div>

                        {/* Decorative Dot */}
                        <div className="absolute -bottom-5 right-10 h-3 w-3 rounded-full bg-[#AFA0C8]" />
                    </div>
                </div>
            </div>
        </section>
    );
}
