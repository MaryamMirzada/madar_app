
import Link from "next/link";
import {
    ArrowLeft,
    BrainCircuit,
    MessageCircle,
    Sparkles,
    HeartPulse,
} from "lucide-react";

export default function EducationCTA() {
    return (
        <section className="bg-[#FBF9F6] px-5 py-16 sm:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#62527A] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-14">
                    {/* Decorative shapes */}
                    <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute -bottom-32 right-1/3 h-80 w-80 rounded-full border border-white/10" />
                    <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-white/[0.06] to-transparent" />

                    <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
                        <div className="max-w-2xl">
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90">
                                <Sparkles size={16} />
                                دستیار هوشمند مادر
                            </div>

                            <h2 className="text-2xl font-extrabold leading-[1.8] sm:text-3xl lg:text-4xl">
                                سوالی درباره سلامت خود یا کودکتان دارید؟
                            </h2>

                            <p className="mt-4 max-w-xl text-sm leading-8 text-white/75 sm:text-base">
                                سوالات آموزشی خود را مطرح کنید و درباره بارداری،
                                ولادت، تغذیه و مراقبت از کودک اطلاعات بیشتری
                                دریافت نمایید.
                            </p>

                            <Link
                                href="/ai-assistant"
                                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#62527A] transition hover:-translate-y-0.5 hover:bg-[#FBF9F6]"
                            >
                                گفتگو با دستیار هوشمند
                                <ArrowLeft size={18} />
                            </Link>

                            <p className="mt-5 max-w-xl text-xs leading-7 text-white/60">
                                پاسخ‌های دستیار جنبه آموزشی دارند و جایگزین
                                معاینه، تشخیص داکتر یا خدمات عاجل صحی نیستند.
                            </p>
                        </div>

                        <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:h-56 sm:w-56">
                            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-white/10 sm:h-44 sm:w-44">
                                <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] bg-white text-[#62527A] shadow-xl sm:h-28 sm:w-28">
                                    <BrainCircuit size={52} strokeWidth={1.5} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative mt-10 grid grid-cols-1 gap-3 border-t border-white/15 pt-7 sm:grid-cols-3">
                        <div className="flex items-center gap-3 text-sm text-white/85">
                            <MessageCircle size={19} />
                            پرسش و پاسخ آموزشی
                        </div>

                        <div className="flex items-center gap-3 text-sm text-white/85">
                            <HeartPulse size={19} />
                            آگاهی از سلامت مادر
                        </div>

                        <div className="flex items-center gap-3 text-sm text-white/85">
                            <Sparkles size={19} />
                            راهنمایی درباره مراقبت کودک
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
