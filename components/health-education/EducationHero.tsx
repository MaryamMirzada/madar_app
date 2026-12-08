
import Link from "next/link";
import {
    ArrowLeft,
    BookOpenCheck,
    HeartPulse,
    Search,
    ShieldCheck,
} from "lucide-react";

export default function EducationHero() {
    return (
        <section className="relative overflow-hidden bg-[#FBF9F6] px-5 pb-14 pt-16 sm:px-8 lg:pb-20 lg:pt-24">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#AFA0C8]/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#9EB7A5]/15 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="max-w-2xl">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white/80 px-4 py-2 text-sm font-medium text-[#62527A]">
                        <BookOpenCheck size={17} />
                        <span>مرکز آموزش صحت مادر و کودک</span>
                    </div>

                    <h1 className="text-3xl font-extrabold leading-[1.65] text-[#302B36] sm:text-4xl lg:text-5xl">
                        آگاهی بیشتر،
                        <span className="block text-[#62527A]">
                            مراقبت بهتر
                        </span>
                    </h1>

                    <p className="mt-5 max-w-xl text-base leading-9 text-[#756E79] sm:text-lg">
                        با آموزش‌های صحی معتبر و کاربردی، از دوران بارداری
                        تا ولادت، شیردهی و مراقبت از کودک همراه شما هستیم.
                        قدم‌به‌قدم برای سلامت مادر و آینده‌ای سالم‌تر.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                            href="#video-library"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#514265]"
                        >
                            مشاهده آموزش‌ها
                            <ArrowLeft size={18} />
                        </Link>

                        <Link
                            href="#education-categories"
                            className="inline-flex items-center gap-2 rounded-xl border border-[#62527A]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#62527A] transition hover:border-[#62527A] hover:bg-[#62527A]/5"
                        >
                            دسته‌بندی موضوعات
                        </Link>
                    </div>

                    <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[#302B36]/10 pt-6">
                        <div className="flex items-center gap-2 text-sm text-[#756E79]">
                            <ShieldCheck size={19} className="text-[#9EB7A5]" />
                            آموزش‌های آگاهی‌بخش
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[#756E79]">
                            <HeartPulse size={19} className="text-[#9EB7A5]" />
                            سلامت مادر و کودک
                        </div>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-lg">
                    <div className="absolute -inset-4 rounded-[2rem] bg-[#AFA0C8]/15 blur-2xl" />

                    <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-3 shadow-[0_20px_60px_rgba(48,43,54,0.09)]">
                        <div className="relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-[#62527A] p-7 text-white sm:min-h-[390px] sm:p-9">
                            <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
                            <div className="absolute -bottom-20 -right-12 h-64 w-64 rounded-full border border-white/10" />

                            <div className="relative">
                                <span className="text-xs font-medium tracking-wide text-white/70">
                                    MADAR HEALTH EDUCATION
                                </span>

                                <h2 className="mt-6 text-2xl font-bold leading-[1.8] sm:text-3xl">
                                    دانش صحی،
                                    <br />
                                    همراه هر مادر
                                </h2>

                                <p className="mt-3 max-w-xs text-sm leading-8 text-white/75">
                                    یادگیری موضوعات مهم صحی برای مراقبت آگاهانه
                                    از خود و فرزندتان.
                                </p>
                            </div>

                            <div className="relative mt-10 flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                <div>
                                    <p className="text-sm font-bold">
                                        از بارداری تا مراقبت کودک
                                    </p>
                                    <p className="mt-1 text-xs text-white/65">
                                        آموزش در تمام مراحل مادری
                                    </p>
                                </div>
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                                    <HeartPulse size={23} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute -bottom-5 -right-3 hidden items-center gap-3 rounded-2xl border border-[#302B36]/5 bg-white px-4 py-3 shadow-lg sm:flex">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9EB7A5]/20 text-[#627E69]">
                            <BookOpenCheck size={21} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-[#302B36]">
                                یادگیری آسان
                            </p>
                            <p className="text-xs text-[#89828D]">
                                آموزش‌های کاربردی و ساده
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
