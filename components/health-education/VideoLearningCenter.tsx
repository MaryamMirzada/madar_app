
"use client";

import { useMemo, useState } from "react";
import {
    Activity,
    ArrowLeft,
    Baby,
    BookOpen,
    Heart,
    Hospital,
    Milk,
    Play,
    Search,
    ShieldAlert,
    Syringe,
    X,
    Apple,
    Brain,
    Users,
    Video,
} from "lucide-react";

import {
    educationVideos,
    educationVideoCategories,
} from "../../app/data/videos";

const iconMap = {
    BookOpen,
    Baby,
    Heart,
    Milk,
    Activity,
    Hospital,
    Syringe,
    ShieldAlert,
    Apple,
    Brain,
    Users,
};

export default function VideoLearningCenter() {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [activeVideo, setActiveVideo] = useState<
        (typeof educationVideos)[number] | null
    >(null);

    const filteredVideos = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return educationVideos.filter((video) => {
            const matchesCategory =
                selectedCategory === "all" ||
                video.category === selectedCategory;

            const matchesSearch =
                video.title.toLowerCase().includes(query) ||
                video.description.toLowerCase().includes(query);

            return matchesCategory && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    const getCategoryTitle = (categoryId: string) =>
        educationVideoCategories.find(
            (category) => category.id === categoryId
        )?.title ?? "آموزش سلامت";

    return (
        <div dir="rtl" className="bg-[#FBF9F6]">

            {/* Categories */}
            <section className="px-5 py-12 sm:px-8">
                <div className="mx-auto max-w-[1200px]">

                    <div className="mb-7">
                        <span className="text-xs font-bold text-[#62527A]">
                            مرکز آموزش مادر
                        </span>

                        <h2 className="mt-2 text-2xl font-black text-[#302B36] sm:text-3xl">
                            موضوعات آموزشی
                        </h2>

                        <p className="mt-2 text-sm leading-7 text-[#827B88]">
                            موضوع مورد نظر خود را انتخاب کنید و آموزش‌های مرتبط را ببینید.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                        {educationVideoCategories
                            .filter((category) => category.id !== "all")
                            .map((category) => {
                                const Icon =
                                    iconMap[category.icon as keyof typeof iconMap] ??
                                    BookOpen;

                                const count = educationVideos.filter(
                                    (video) => video.category === category.id
                                ).length;

                                const isActive =
                                    selectedCategory === category.id;

                                return (
                                    <button
                                        key={category.id}
                                        onClick={() =>
                                            setSelectedCategory(
                                                isActive ? "all" : category.id
                                            )
                                        }
                                        className={`rounded-2xl border p-4 text-right transition-all duration-200 ${isActive
                                                ? "border-[#62527A] bg-[#62527A] text-white"
                                                : "border-[#EAE5EC] bg-white text-[#302B36] hover:border-[#AFA0C8] hover:shadow-sm"
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span
                                                className={`flex h-10 w-10 items-center justify-center rounded-xl ${isActive
                                                        ? "bg-white/15 text-white"
                                                        : "bg-[#F0ECF5] text-[#62527A]"
                                                    }`}
                                            >
                                                <Icon size={20} />
                                            </span>

                                            <span className={`text-xs ${isActive
                                                    ? "text-white/70"
                                                    : "text-[#AFA0C8]"
                                                }`}>
                                                {count} ویدیو
                                            </span>
                                        </div>

                                        <h3 className="mt-4 text-sm font-extrabold">
                                            {category.title}
                                        </h3>

                                        <p className={`mt-1 text-xs leading-6 ${isActive
                                                ? "text-white/70"
                                                : "text-[#96909A]"
                                            }`}>
                                            {category.description}
                                        </p>
                                    </button>
                                );
                            })}
                    </div>
                </div>
            </section>

            {/* Video Library */}
            <section
                id="video-library"
                className="border-t border-[#EAE5EC] bg-white px-5 py-12 sm:px-8"
            >
                <div className="mx-auto max-w-[1200px]">

                    <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="text-xs font-bold text-[#62527A]">
                                کتابخانه ویدیویی
                            </span>

                            <h2 className="mt-2 text-2xl font-black text-[#302B36] sm:text-3xl">
                                آموزش‌های ویدیویی
                            </h2>

                            <p className="mt-2 text-sm leading-7 text-[#827B88]">
                                ویدیوی مورد نظر خود را جستجو و تماشا کنید.
                            </p>
                        </div>

                        <span className="flex items-center gap-2 text-xs text-[#827B88]">
                            <Video size={16} className="text-[#62527A]" />
                            {filteredVideos.length} ویدیو
                        </span>
                    </div>

                    {/* Search */}
                    <div className="mb-7">
                        <div className="relative">
                            <Search
                                size={19}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                            />

                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(event) =>
                                    setSearchQuery(event.target.value)
                                }
                                placeholder="جستجوی آموزش..."
                                className="w-full rounded-xl border border-[#EAE5EC] bg-[#FBF9F6] py-3.5 pr-12 pl-12 text-sm text-[#302B36] outline-none transition focus:border-[#AFA0C8] focus:ring-2 focus:ring-[#AFA0C8]/15"
                            />

                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery("")}
                                    aria-label="پاک کردن جستجو"
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#827B88]"
                                >
                                    <X size={17} />
                                </button>
                            )}
                        </div>

                        {/* Category Filters */}
                        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                            {educationVideoCategories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() =>
                                        setSelectedCategory(category.id)
                                    }
                                    className={`shrink-0 rounded-lg px-4 py-2.5 text-xs font-bold transition ${selectedCategory === category.id
                                            ? "bg-[#62527A] text-white"
                                            : "bg-[#F5F2F7] text-[#62527A] hover:bg-[#EAE5EC]"
                                        }`}
                                >
                                    {category.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Videos */}
                    {filteredVideos.length > 0 ? (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredVideos.map((video) => (
                                <article
                                    key={video.id}
                                    className="group overflow-hidden rounded-2xl border border-[#EAE5EC] bg-white transition hover:border-[#AFA0C8] hover:shadow-md"
                                >
                                    <button
                                        onClick={() => setActiveVideo(video)}
                                        className="block w-full text-right"
                                    >
                                        <div className="relative aspect-video overflow-hidden bg-[#F0ECF5]">
                                            <img
                                                src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                                                alt={video.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />

                                            <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition group-hover:bg-black/25">
                                                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#62527A] shadow-lg">
                                                    <Play
                                                        size={20}
                                                        fill="currentColor"
                                                    />
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-4">
                                            <span className="text-[11px] font-bold text-[#587360]">
                                                {getCategoryTitle(video.category)}
                                            </span>

                                            <h3 className="mt-2 text-sm font-extrabold leading-7 text-[#302B36] transition group-hover:text-[#62527A]">
                                                {video.title}
                                            </h3>

                                            <p className="mt-2 line-clamp-2 text-xs leading-6 text-[#827B88]">
                                                {video.description}
                                            </p>

                                            <div className="mt-4 flex items-center justify-between border-t border-[#F0ECF5] pt-3">
                                                <span className="flex items-center gap-2 text-xs font-bold text-[#62527A]">
                                                    <Play size={14} />
                                                    تماشای ویدیو
                                                </span>

                                                <ArrowLeft
                                                    size={17}
                                                    className="text-[#AFA0C8] transition group-hover:-translate-x-1"
                                                />
                                            </div>
                                        </div>
                                    </button>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-[#D8CBE8] bg-[#FBF9F6] px-5 py-14 text-center">
                            <Search
                                size={28}
                                className="mx-auto text-[#AFA0C8]"
                            />

                            <h3 className="mt-4 font-extrabold text-[#302B36]">
                                ویدیویی پیدا نشد
                            </h3>

                            <p className="mt-2 text-sm text-[#827B88]">
                                لطفاً عبارت جستجو یا دسته‌بندی را تغییر دهید.
                            </p>

                            <button
                                onClick={() => {
                                    setSelectedCategory("all");
                                    setSearchQuery("");
                                }}
                                className="mt-5 rounded-xl bg-[#62527A] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#514265]"
                            >
                                نمایش همه ویدیوها
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Video Player */}
            {activeVideo && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#302B36]/90 p-3 backdrop-blur-sm sm:p-6"
                    onClick={() => setActiveVideo(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="پخش ویدیوی آموزشی"
                >
                    <div
                        className="w-full max-w-[900px] overflow-hidden rounded-2xl bg-white shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-3 p-4">
                            <div className="min-w-0">
                                <span className="text-xs font-bold text-[#62527A]">
                                    {getCategoryTitle(activeVideo.category)}
                                </span>

                                <h3 className="mt-1 truncate text-sm font-extrabold text-[#302B36]">
                                    {activeVideo.title}
                                </h3>
                            </div>

                            <button
                                onClick={() => setActiveVideo(null)}
                                aria-label="بستن ویدیو"
                                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A] hover:bg-[#E6DFEE]"
                            >
                                <X size={19} />
                            </button>
                        </div>

                        <div className="aspect-video w-full bg-black">
                            <iframe
                                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                                title={activeVideo.title}
                                className="h-full w-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>

                        <div className="p-4 sm:p-5">
                            <p className="text-sm leading-7 text-[#827B88]">
                                {activeVideo.description}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
