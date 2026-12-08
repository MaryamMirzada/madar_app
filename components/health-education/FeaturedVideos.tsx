
"use client";

import { Play, Sparkles, ArrowLeft } from "lucide-react";
import { educationVideos, educationVideoCategories } from "../../app/data/videos";

const featuredVideoIds = [
    "pregnancy-care",
    "breastfeeding",
    "newborn-care",
];

export default function FeaturedVideos() {
    const featuredVideos = featuredVideoIds
        .map((id) => educationVideos.find((video) => video.id === id))
        .filter((video) => video !== undefined);

    const handleVideoClick = (category: string) => {
        window.dispatchEvent(
            new CustomEvent("education-category-change", {
                detail: category,
            })
        );

        document.getElementById("video-library")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
            <div className="mx-auto max-w-7xl">
                <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#62527A]">
                            <Sparkles size={18} />
                            آموزش‌های منتخب
                        </div>

                        <h2 className="text-2xl font-extrabold leading-[1.7] text-[#302B36] sm:text-3xl">
                            آموزش‌های مهم برای هر مادر
                        </h2>

                        <p className="mt-2 max-w-2xl text-sm leading-8 text-[#817A85]">
                            مجموعه‌ای از آموزش‌های کاربردی برای آگاهی بیشتر
                            درباره سلامت مادر و کودک.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            document.getElementById("video-library")?.scrollIntoView({
                                behavior: "smooth",
                            })
                        }
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#62527A] transition hover:gap-3"
                    >
                        همه آموزش‌ها
                        <ArrowLeft size={17} />
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {featuredVideos.map((video, index) => {
                        const categoryTitle =
                            educationVideoCategories.find(
                                (category) => category.id === video.category
                            )?.title ?? "آموزش صحی";

                        return (
                            <article
                                key={video.id}
                                className="group overflow-hidden rounded-2xl border border-[#302B36]/[0.07] bg-[#FBF9F6] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(48,43,54,0.08)]"
                            >
                                <button
                                    type="button"
                                    onClick={() => handleVideoClick(video.category)}
                                    aria-label={`مشاهده آموزش ${video.title}`}
                                    className="relative block aspect-video w-full overflow-hidden bg-[#302B36] text-right"
                                >
                                    <img
                                        src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                                        alt={video.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-[#302B36]/25 transition group-hover:bg-[#302B36]/40" />

                                    <span className="absolute inset-0 flex items-center justify-center">
                                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#62527A] shadow-xl transition group-hover:scale-110">
                                            <Play size={22} fill="currentColor" />
                                        </span>
                                    </span>

                                    <span className="absolute right-4 top-4 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-bold text-[#62527A]">
                                        {index === 0 ? "پیشنهاد ویژه" : categoryTitle}
                                    </span>
                                </button>

                                <div className="p-5">
                                    <span className="text-xs font-semibold text-[#62527A]">
                                        {categoryTitle}
                                    </span>

                                    <h3 className="mt-2 min-h-[56px] text-base font-bold leading-7 text-[#302B36]">
                                        {video.title}
                                    </h3>

                                    <p className="mt-2 line-clamp-2 text-sm leading-7 text-[#817A85]">
                                        {video.description}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => handleVideoClick(video.category)}
                                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#62527A] transition hover:gap-3"
                                    >
                                        مشاهده آموزش
                                        <ArrowLeft size={16} />
                                    </button>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {featuredVideos.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-[#AFA0C8] bg-[#FBF9F6] px-5 py-12 text-center">
                        <p className="text-sm text-[#817A85]">
                            هنوز ویدیوی منتخب اضافه نشده است.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
