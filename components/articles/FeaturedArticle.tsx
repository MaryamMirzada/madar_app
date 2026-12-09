
import Image from "next/image";
import {
    CalendarDays,
    Clock3,
    Heart,
    Sparkles,
} from "lucide-react";
import featured_pregnancy from '../../public/images/pregnancy_img.jpg'

export default function FeaturedArticle() {
    return (
        <section dir="rtl" className="bg-[#FBF9F6] px-5 py-12 sm:px-8 sm:py-16">
            <div className="mx-auto max-w-[1150px]">

                <div className="overflow-hidden rounded-[28px] border border-[#AFA0C8]/25 bg-white p-3 shadow-[0_15px_45px_rgba(48,43,54,0.06)] sm:p-5">

                    {/* Header */}
                    <div className="mb-5 flex items-center gap-3 px-2 pt-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#AFA0C8]/20 text-[#62527A]">
                            <Sparkles size={21} />
                        </div>

                        <div>
                            <h2 className="text-lg font-extrabold text-[#302B36]">
                                مقاله منتخب
                            </h2>
                            <p className="mt-1 text-xs text-[#302B36]/50">
                                پیشنهاد ویژه برای آگاهی و سلامت شما
                            </p>
                        </div>

                        <span className="mr-auto rounded-full bg-[#9EB7A5]/20 px-3 py-2 text-[11px] font-bold text-[#55715D]">
                            ویژه
                        </span>
                    </div>

                    {/* Article content */}
                    <div className="grid overflow-hidden rounded-[22px] bg-[#FBF9F6] lg:grid-cols-2">

                        {/* Image */}
                        <div className="relative min-h-[270px] overflow-hidden sm:min-h-[370px] lg:min-h-[420px]">
                            <Image
                                src={featured_pregnancy}
                                alt="مادر باردار در دوران حاملگی"
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover"
                            />

                            <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-[#62527A] px-4 py-2 text-xs font-bold text-white shadow-lg">
                                <Heart size={14} />
                                سلامت مادر
                            </div>
                        </div>

                        {/* Description */}
                        <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">

                            <div className="flex flex-wrap gap-2">
                                <span className="rounded-full bg-[#AFA0C8]/20 px-3 py-2 text-xs font-bold text-[#62527A]">
                                    دوران بارداری
                                </span>

                                <span className="rounded-full bg-[#9EB7A5]/20 px-3 py-2 text-xs font-bold text-[#55715D]">
                                    آگاهی صحی
                                </span>
                            </div>

                            <h3 className="mt-6 text-2xl font-black leading-[1.8] text-[#302B36] sm:text-3xl">
                                علایم حمل چیست؟
                                <span className="block text-[#62527A]">
                                    آشنایی با نشانه‌های اولیه بارداری
                                </span>
                            </h3>

                            <p className="mt-5 text-sm leading-[2.5] text-[#302B36]/65 sm:text-base">
                                آیا می‌دانید نخستین نشانه‌های بارداری کدام‌اند؟
                                در این مطلب با علایم ابتدایی حمل، تغییرات بدن،
                                زمان مناسب انجام آزمایش بارداری و نکات مهم
                                مراقبت از سلامت مادر آشنا می‌شوید.
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#62527A]/10 pt-5 text-xs text-[#302B36]/55">
                                <span className="flex items-center gap-2">
                                    <Clock3 size={16} className="text-[#62527A]" />
                                    ۸ دقیقه مطالعه
                                </span>

                                <span className="flex items-center gap-2">
                                    <CalendarDays size={16} className="text-[#62527A]" />
                                    مقاله آموزشی
                                </span>
                            </div>

                            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#62527A]/70">
                                <Heart size={16} />
                                <span>آگاهی بیشتر، مراقبت بهتر از مادر و کودک</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
