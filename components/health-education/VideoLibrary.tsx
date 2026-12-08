
"use client";

import { useMemo, useState } from "react";
import {
    Play,
    Search,
    Video,
    ExternalLink,
} from "lucide-react";

import {
    educationVideos,
    educationVideoCategories,
} from "../../app/data/videos";

type VideoLibraryProps = {
    initialCategory?: string;
};

export default function VideoLibrary({
    initialCategory = "all",
}: VideoLibraryProps) {
    const [activeCategory, setActiveCategory] = useState(initialCategory);
    const [search, setSearch] = useState("");
    const [activeVideo, setActiveVideo] = useState<string | null>(null);

    const filteredVideos = useMemo(() => {
        return educationVideos.filter((video) => {
            const matchesCategory =
                activeCategory === "all" ||
                video.category === activeCategory;

            const matchesSearch =
                video.title.toLowerCase().includes(search.toLowerCase()) ||
                video.description.toLowerCase().includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, search]);

    const selectedVideo = educationVideos.find(
        (video) => video.id === activeVideo
    );

    return (
        <section
            id="video-library"
            className="bg-[#FBF9F6] px-5 py-16 sm:px-8 lg:py-20"
        >
            <div className="mx-auto max-w-7xl">
                {/* Section heading */}
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#62527A]">
                            <Video size={18} />
                            <span>کتابخانه ویدیویی</span>
                        </div>

                        <h2 className="text-2xl font-extrabold leading-[1.7] text-[#302B36] sm:text-3xl">
                            آموزش ببینید،
                            <span className="text-[#62527A]">
                                {" "}آگاهانه مراقبت کنید
                            </span>
                        </h2>

                        <p className="mt-3 max-w-2xl text-sm leading-8 text-[#817A85]">
                            ویدیوهای آموزشی را انتخاب کنید و درباره سلامت
                            مادر و کودک بیشتر بیاموزید.
                        </p>
                    </div>

                    <div className="relative w-full lg:max-w-xs">
                        <Search
                            size={19}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                        />

                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="جستجوی آموزش..."
                            className="w-full rounded-xl border border-[#302B36]/10 bg-white py-3.5 pr-11 pl-4 text-sm text-[#302B36] outline-none transition placeholder:text-[#A29BA5] focus:border-[#62527A]"
                        />
                    </div>
                </div>

                {/* Categories */}
                <div className="mt-9 flex gap-2 overflow-x-auto pb-3">
                    {educationVideoCategories.map((category) => (
                        <button
                            key={category.id}
                            type="button"
                            onClick={() => setActiveCategory(category.id)}
                            className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${activeCategory === category.id
                                    ? "bg-[#62527A] text-white shadow-md shadow-[#62527A]/15"
                                    : "border border-[#302B36]/10 bg-white text-[#756E79] hover:border-[#AFA0C8] hover:text-[#62527A]"
                                }`}
                        >
                            {category.title}
                        </button>
                    ))}
                </div>

                {/* Video cards */}
                {filteredVideos.length > 0 ? (
                    <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredVideos.map((video) => {
                            const isPlaying = activeVideo === video.id;

                            return (
                                <article
                                    key={video.id}
                                    className="group overflow-hidden rounded-2xl border border-[#302B36]/[0.07] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(48,43,54,0.08)]"
                                >
                                    <div className="relative aspect-video overflow-hidden bg-[#302B36]">
                                        {isPlaying ? (
                                            <iframe
                                                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                                                title={video.title}
                                                className="h-full w-full"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                referrerPolicy="strict-origin-when-cross-origin"
                                                allowFullScreen
                                            />
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => setActiveVideo(video.id)}
                                                aria-label={`پخش ویدیو: ${video.title}`}
                                                className="relative flex h-full w-full items-center justify-center bg-cover bg-center"
                                                style={{
                                                    backgroundImage: `linear-gradient(rgba(48,43,54,0.25), rgba(48,43,54,0.45)), url(https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg)`,
                                                }}
                                            >
                                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#62527A] shadow-xl transition duration-300 group-hover:scale-110">
                                                    <Play size={23} fill="currentColor" />
                                                </span>

                                                <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-black/45 px-2.5 py-1.5 text-xs font-medium text-white">
                                                    <Video size={14} />
                                                    پخش ویدیو
                                                </span>
                                            </button>
                                        )}
                                    </div>

                                    <div className="p-5">
                                        <div className="mb-3 flex items-center justify-between gap-3">
                                            <span className="rounded-lg bg-[#AFA0C8]/20 px-3 py-1.5 text-xs font-bold text-[#62527A]">
                                                {educationVideoCategories.find(
                                                    (item) => item.id === video.category
                                                )?.title ?? "آموزش صحی"}
                                            </span>

                                            <span className="text-xs text-[#918995]">
                                                منبع: {video.source}
                                            </span>
                                        </div>

                                        <h3 className="text-base font-bold leading-7 text-[#302B36] transition group-hover:text-[#62527A]">
                                            {video.title}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 text-sm leading-7 text-[#817A85]">
                                            {video.description}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setActiveVideo(
                                                    isPlaying ? null : video.id
                                                )
                                            }
                                            className="mt-5 flex items-center gap-2 text-sm font-bold text-[#62527A] transition hover:gap-3"
                                        >
                                            {isPlaying ? "بستن ویدیو" : "مشاهده آموزش"}
                                            <Play size={15} />
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <div className="mt-8 rounded-2xl border border-dashed border-[#AFA0C8] bg-white px-5 py-14 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#AFA0C8]/20 text-[#62527A]">
                            <Search size={24} />
                        </div>

                        <h3 className="mt-4 font-bold text-[#302B36]">
                            آموزشی پیدا نشد
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-[#817A85]">
                            موضوع دیگری جستجو کنید یا دسته‌بندی دیگری را انتخاب نمایید.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setActiveCategory("all");
                                setActiveVideo(null);
                            }}
                            className="mt-5 text-sm font-bold text-[#62527A] hover:underline"
                        >
                            نمایش همه آموزش‌ها
                        </button>
                    </div>
                )}

                {/* Video note */}
                <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#9EB7A5]/30 bg-[#9EB7A5]/10 p-5 sm:flex-row sm:items-center">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#627E69]">
                        <Video size={21} />
                    </div>

                    <p className="text-sm leading-7 text-[#5F6F61]">
                        برای صرفه‌جویی در مصرف اینترنت، ویدیوها فقط پس از
                        انتخاب شما بارگذاری می‌شوند. برای پخش آن‌ها به
                        اتصال اینترنت نیاز دارید.
                    </p>
                </div>

                {/* Selected video external link */}
                {selectedVideo && (
                    <div className="mt-5">
                        <a
                            href={`https://www.youtube.com/watch?v=${selectedVideo.youtubeId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs font-semibold text-[#817A85] hover:text-[#62527A]"
                        >
                            <ExternalLink size={14} />
                            باز کردن در YouTube
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
}
