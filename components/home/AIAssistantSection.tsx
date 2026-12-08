
import Link from "next/link";
import { ArrowLeft, Sparkles, MessageCircle } from "lucide-react";

export default function AIAssistantSection() {
    return (
        <section className="bg-[#FBF9F6] px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
            <div
                dir="ltr"
                className="
                    mx-auto grid max-w-[1200px]
                    grid-cols-1 items-center
                    gap-9 rounded-[26px]
                    bg-[#F0ECF5]
                    px-6 py-8
                    sm:px-9 sm:py-10
                    lg:grid-cols-2
                    lg:gap-14
                    lg:px-12 lg:py-10
                "
            >
                {/* Chat Preview */}
                <div className="order-2 w-full lg:order-1">
                    <div
                        dir="rtl"
                        className="
                            rounded-[20px] border border-white/80
                            bg-[#FBF9F6]
                            p-5 shadow-[0_8px_28px_rgba(48,43,54,0.04)]
                            sm:p-7
                        "
                    >
                        {/* User Message */}
                        <div className="mb-5 flex items-start gap-2">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0ECF5] text-[#62527A]">
                                <MessageCircle size={16} />
                            </div>

                            <div className="rounded-2xl rounded-tr-sm bg-[#F5F1F7] px-4 py-3">
                                <p className="text-sm leading-7 text-[#62527A]">
                                    در دوران شیردهی چه غذاهایی مناسب است؟
                                </p>
                            </div>
                        </div>

                        {/* AI Response */}
                        <div className="flex items-start gap-2">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#62527A] text-white">
                                <Sparkles size={16} />
                            </div>

                            <div className="
                                flex-1 rounded-2xl rounded-tr-sm
                                border-r-[3px] border-[#9EB7A5]
                                bg-[#EDF1EB] px-4 py-3.5
                            ">
                                <p className="text-sm leading-[2.1] text-[#514D55]">
                                    غذاهای متنوع و آب کافی می‌توانند به
                                    مراقبت عمومی شما کمک کنند. برای نیازهای
                                    ویژه با کارمند صحی مشوره کنید.
                                </p>
                            </div>
                        </div>

                        {/* Preview Footer */}
                        <div className="mt-5 flex items-center justify-between border-t border-[#EAE5EC] pt-4">
                            <span className="text-xs text-[#96909A]">
                                نمونه گفت‌وگو با دستیار مادر
                            </span>

                            <span className="flex items-center gap-1.5 text-xs font-medium text-[#718B77]">
                                <span className="h-2 w-2 rounded-full bg-[#9EB7A5]" />
                                دستیار هوشمند
                            </span>
                        </div>
                    </div>
                </div>

                {/* Text Content */}
                <div
                    dir="rtl"
                    className="
                        order-1 flex flex-col
                        items-start text-right
                        lg:order-2
                    "
                >
                    {/* Eyebrow */}
                    <div className="mb-4 flex items-center gap-2">
                        <Sparkles size={17} className="text-[#62527A]" />
                        <span className="text-sm font-semibold text-[#827394]">
                            همیشه برای پرسیدن جا هست
                        </span>
                    </div>

                    {/* Heading */}
                    <h2 className="
                        text-[26px] font-extrabold
                        leading-[1.7] text-[#302B36]
                        sm:text-[32px]
                        lg:text-[36px]
                    ">
                        دستیار هوشمند مادر
                    </h2>

                    {/* Description */}
                    <p className="
                        mt-4 max-w-[490px]
                        text-sm leading-[2.2]
                        text-[#716B76]
                        sm:text-base
                    ">
                        درباره مراقبت‌های عمومی بارداری، شیردهی و طفل
                        به زبان ساده بپرسید؛ حتی بدون ورود به جزئیات پیچیده.
                    </p>

                    {/* CTA */}
                    <Link
                        href="/ai-assistant"
                        className="
                            mt-6 inline-flex items-center
                            gap-3 rounded-xl
                            bg-[#62527A] px-6 py-3
                            text-sm font-bold text-white
                            shadow-sm
                            transition-all duration-200
                            hover:-translate-y-0.5
                            hover:bg-[#514265]
                            hover:shadow-md
                        "
                    >
                        از دستیار بپرسید
                        <ArrowLeft size={18} />
                    </Link>

                    {/* Small Note */}
                    <p className="mt-4 max-w-[420px] text-xs leading-7 text-[#827B88]">
                        این دستیار برای آگاهی و آموزش طراحی شده است و
                        جایگزین مشوره و معاینه داکتر یا کارمند صحی نیست.
                    </p>
                </div>
            </div>
        </section>
    );
}
