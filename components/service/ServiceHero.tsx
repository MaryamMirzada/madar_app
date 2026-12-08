
import {
    Heart,
    Sparkles,
    ArrowDown,
    ShieldCheck,
} from "lucide-react";

export default function ServicesHero() {
    return (
        <section
            dir="rtl"
            className="relative overflow-hidden bg-[#FBF9F6] px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-14"
        >
            <div className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full bg-[#AFA0C8]/15 blur-3xl" />

            <div className="relative mx-auto max-w-[1100px]">
                <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">

                    {/* متن هیدر */}
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white px-4 py-2">
                            <Heart
                                size={16}
                                className="text-[#62527A]"
                            />
                            <span className="text-xs font-bold text-[#62527A]">
                                خدمات صحی و آموزشی مادر
                            </span>
                        </div>

                        <h1 className="max-w-[650px] text-3xl font-extrabold leading-[1.7] text-[#302B36] sm:text-4xl lg:text-[46px]">
                            مراقبت آگاهانه،
                            <span className="text-[#62527A]">
                                {" "}برای فردایی سالم‌تر
                            </span>
                        </h1>

                        <p className="mt-5 max-w-[570px] text-sm leading-8 text-[#302B36]/65 sm:text-base">
                            در مادر، مجموعه‌ای از خدمات و ابزارهای
                            آموزشی فراهم شده است تا در مسیر بارداری،
                            ولادت و مراقبت از کودک، معلومات قابل فهم
                            و راهنمایی‌های مفید در دسترس شما باشد.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <a
                                href="#services"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#514265]"
                            >
                                مشاهده خدمات
                                <ArrowDown size={17} />
                            </a>

                            <div className="flex items-center gap-2 px-2 text-xs text-[#302B36]/55">
                                <ShieldCheck
                                    size={17}
                                    className="text-[#9EB7A5]"
                                />
                                <span>
                                    آگاهی و آموزش برای سلامت بهتر
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* بخش تصویری */}
                    <div className="relative mx-auto w-full max-w-[460px]">
                        <div className="relative overflow-hidden rounded-[32px] bg-[#62527A]/10 p-5 sm:p-7">
                            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-[#AFA0C8]/40" />
                            <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-[#9EB7A5]/20 blur-2xl" />

                            <div className="relative space-y-4">

                                <div className="rounded-2xl bg-white p-5 shadow-sm">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#62527A]/10">
                                            <Heart
                                                size={21}
                                                className="text-[#62527A]"
                                            />
                                        </div>

                                        <div>
                                            <p className="text-sm font-extrabold text-[#302B36]">
                                                سلامت مادر
                                            </p>
                                            <p className="mt-1 text-xs text-[#302B36]/50">
                                                آگاهی در دوران بارداری
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mr-8 rounded-2xl bg-white p-5 shadow-sm">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#9EB7A5]/20">
                                            <Sparkles
                                                size={21}
                                                className="text-[#668873]"
                                            />
                                        </div>

                                        <div>
                                            <p className="text-sm font-extrabold text-[#302B36]">
                                                دستیار هوشمند
                                            </p>
                                            <p className="mt-1 text-xs text-[#302B36]/50">
                                                پاسخ به پرسش‌های شما
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="ml-8 rounded-2xl bg-white p-5 shadow-sm">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#AFA0C8]/20">
                                            <ShieldCheck
                                                size={21}
                                                className="text-[#62527A]"
                                            />
                                        </div>

                                        <div>
                                            <p className="text-sm font-extrabold text-[#302B36]">
                                                مراقبت از کودک
                                            </p>
                                            <p className="mt-1 text-xs text-[#302B36]/50">
                                                راهنمایی‌های دوران نوزادی
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div className="absolute -bottom-5 right-8 rounded-xl border border-[#AFA0C8]/25 bg-white px-4 py-3 shadow-[0_8px_25px_rgba(48,43,54,0.06)]">
                            <p className="text-xs font-bold text-[#62527A]">
                                همراه شما در مسیر مادری
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
