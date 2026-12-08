
"use client";

import { Heart, Play, ShieldCheck } from "lucide-react";

export default function PregnancyCareVideo() {
    return (
        <section
            dir="rtl"
            className="w-full bg-[#FBF9F6] py-12 md:py-16"
        >
            <div className="mx-auto max-w-7xl px-5 md:px-8">

                <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">

                    {/* Video Section */}
                    <div className="relative w-full overflow-hidden rounded-3xl bg-[#62527A] shadow-md aspect-video">

                        <iframe
                            className="absolute inset-0 h-full w-full"
                            src="https://www.youtube.com/embed/vIIcKmKNkk8"
                            title="What is Prenatal and Antenatal Care?"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            loading="lazy"
                        />

                    </div>

                    {/* Text Section */}
                    <div className="flex flex-col gap-5 text-right">

                        {/* Label */}
                        <div className="flex items-center gap-2 text-[#62527A]">
                            <Heart size={20} />

                            <span className="text-sm font-medium">
                                همراه مادر در دوران بارداری
                            </span>
                        </div>

                        {/* Title */}
                        <h2 className="text-2xl font-bold leading-relaxed text-[#302B36] md:text-3xl">
                            اهمیت مراقبت‌های دوران بارداری
                        </h2>

                        {/* Description */}
                        <p className="text-sm leading-8 text-[#6F6875] md:text-base">
                            دوران بارداری یکی از مهم‌ترین مراحل زندگی مادر و
                            کودک است. مراقبت‌های منظم صحی، تغذیه مناسب و
                            آگاهی از علائم خطر به تشخیص زودهنگام مشکلات
                            کمک می‌کنند و زمینه یک بارداری سالم‌تر را فراهم
                            می‌سازند.
                        </p>

                        {/* Information Box */}
                        <div className="flex items-center gap-3 rounded-2xl bg-[#F0EBF5] p-4">

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#62527A] text-white">
                                <ShieldCheck size={21} />
                            </div>

                            <div>
                                <p className="font-semibold text-[#302B36]">
                                    مراقبت منظم، مادر سالم‌تر
                                </p>

                                <p className="mt-1 text-xs leading-6 text-[#81788B]">
                                    برای بارداری سالم‌تر و آگاهانه‌تر
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
