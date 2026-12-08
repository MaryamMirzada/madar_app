
"use client";

import { useMemo, useState } from "react";
import {
    Activity,
    ArrowLeft,
    Baby,
    BookOpen,
    Clock3,
    Heart,
    Hospital,
    Milk,
    Play,
    Search,
    ShieldAlert,
    Syringe,
    X,
    Sparkles,
    Video,
    ChevronLeft,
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
};

export default function VideoLearningCenter() {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [activeVideo, setActiveVideo] = useState<
        (typeof educationVideos)[number] | null
    >(null);

    const featuredVideos = educationVideos.filter(
        (video) => video.featured
    );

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

    const selectCategory = (categoryId: string) => {
        setSelectedCategory(categoryId);

        document.getElementById("video-library")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const getCategoryTitle = (categoryId: string) =>
        educationVideoCategories.find(
            (category) => category.id === categoryId
        )?.title ?? "آموزش سلامت";

    return (
        <div dir="rtl" className="bg-[#FBF9F6]">

            {/* Categories */}
            <section className="px-5 py-14 sm:px-8 lg:py-20">
                <div className="mx-auto max-w-[1250px]">

                    <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold text-[#62527A]">
                                <span className="h-2 w-2 rounded-full bg-[#9EB7A5]" />
                                مرکز آموزش مادر
                            </div>

                            <h2 className="text-2xl font-black text-[#302B36] sm:text-3xl">
                                از کجا یادگیری را شروع کنیم؟
                            </h2>

                            <p className="mt-3 max-w-[600px] text-sm leading-8 text-[#827B88]">
                                موضوع مورد نظر خود را انتخاب کنید و با آموزش‌های
                                ویدیویی، دانش خود را درباره سلامت مادر و کودک افزایش دهید.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[#827B88]">
                            <Video size={17} className="text-[#62527A]" />
                            {educationVideos.length} آموزش در کتابخانه
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                        {educationVideoCategories
                            .filter((category) => category.id !== "all")
                            .map((category, index) => {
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
                                        onClick={() => selectCategory(category.id)}
                                        className={`group relative flex min-h-[165px] flex-col justify-between overflow-hidden rounded-[22px] border p-4 text-right transition-all duration-300 sm:min-h-[185px] sm:p-5 ${isActive
                                                ? "border-[#62527A] bg-[#62527A] shadow-lg shadow-[#62527A]/15"
                                                : "border-[#EAE5EC] bg-white hover:-translate-y-1 hover:border-[#AFA0C8] hover:shadow-lg hover:shadow-[#302B36]/5"
                                            }`}
                                    >
                                        <span className={`absolute -left-7 -top-8 h-24 w-24 rounded-full transition ${isActive
                                                ? "bg-white/5"
                                                : "bg-[#62527A]/[0.035] group-hover:bg-[#62527A]/[0.07]"
                                            }`} />

                                        <div className="relative flex w-full items-center justify-between">
                                            <span className={`flex h-11 w-11 items-center justify-center rounded-2xl transition ${isActive
                                                    ? "bg-white/15 text-white"
                                                    : "bg-[#F0ECF5] text-[#62527A] group-hover:bg-[#62527A] group-hover:text-white"
                                                }`}>
                                                <Icon size={22} />
                                            </span>

                                            <span className={`text-[10px] font-bold ${isActive
                                                    ? "text-white/65"
                                                    : "text-[#AFA0C8]"
                                                }`}>
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>

                                        <div className="relative mt-5">
                                            <h3 className={`text-sm font-extrabold leading-7 sm:text-base ${isActive
                                                    ? "text-white"
                                                    : "text-[#302B36]"
                                                }`}>
                                                {category.title}
                                            </h3>

                                            <p className={`mt-1 text-xs leading-6 ${isActive
                                                    ? "text-white/70"
                                                    : "text-[#96909A]"
                                                }`}>
                                                {category.description}
                                            </p>

                                            <div className={`mt-3 flex items-center justify-between border-t pt-3 text-xs ${isActive
                                                    ? "border-white/15 text-white/80"
                                                    : "border-[#F0ECF5] text-[#62527A]"
                                                }`}>
                                                <span>{count} ویدیو</span>
                                                <ArrowLeft size={15} className="transition group-hover:-translate-x-1" />
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                    </div>
                </div>
            </section>

            {/* Featured Videos */}
            <section className="border-y border-[#EAE5EC] bg-white px-5 py-14 sm:px-8 lg:py-20">
                <div className="mx-auto max-w-[1250px]">

                    <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[#62527A]">
                                <Sparkles size={16} />
                                انتخاب‌های پیشنهادی
                            </div>

                            <h2 className="text-2xl font-black text-[#302B36] sm:text-3xl">
                                آموزش‌های منتخب
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-[#827B88]">
                                برای شروع، این آموزش‌های کاربردی را تماشا کنید.
                            </p>
                        </div>

                        <button
                            onClick={() => {
                                setSelectedCategory("all");
                                document.getElementById("video-library")?.scrollIntoView({
                                    behavior: "smooth",
                                });
                            }}
                            className="group flex w-fit items-center gap-2 text-sm font-bold text-[#62527A] transition hover:text-[#514265]"
                        >
                            مشاهده تمام آموزش‌ها
                            <ArrowLeft size={17} className="transition group-hover:-translate-x-1" />
                        </button>
                    </div>

                    {featuredVideos.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {featuredVideos.map((video) => (
                                <article
                                    key={video.id}
                                    className="group overflow-hidden rounded-[24px] border border-[#EAE5EC] bg-[#FBF9F6] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(48,43,54,0.07)]"
                                >
                                    <button
                                        onClick={() => setActiveVideo(video)}
                                        className="block w-full text-right"
                                    >
                                        <div className="relative aspect-video overflow-hidden bg-[#EAE5EC]">
                                            <img
                                                src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                                                alt={video.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                            />

                                            <div className="absolute inset-0 flex items-center justify-center bg-[#302B36]/10 transition group-hover:bg-[#302B36]/30">
                                                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/60 bg-white/95 text-[#62527A] shadow-xl transition duration-300 group-hover:scale-110">
                                                    <Play size={22} fill="currentColor" />
                                                </span>
                                            </div>

                                            <span className="absolute right-4 top-4 rounded-lg bg-[#302B36]/65 px-3 py-1.5 text-[10px] font-bold text-white backdrop-blur-sm">
                                                آموزش منتخب
                                            </span>

                                            <span className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-lg bg-[#302B36]/65 px-2.5 py-1.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                                                <Clock3 size={12} />
                                                {video.duration}
                                            </span>
                                        </div>

                                        <div className="p-5">
                                            <span className="inline-flex rounded-lg bg-[#9EB7A5]/15 px-3 py-1.5 text-[10px] font-bold text-[#587360]">
                                                {getCategoryTitle(video.category)}
                                            </span>

                                            <h3 className="mt-3 text-base font-extrabold leading-8 text-[#302B36] transition group-hover:text-[#62527A]">
                                                {video.title}
                                            </h3>

                                            <p className="mt-2 line-clamp-2 text-sm leading-7 text-[#827B88]">
                                                {video.description}
                                            </p>

                                            <div className="mt-5 flex items-center justify-between border-t border-[#EAE5EC] pt-4">
                                                <span className="flex items-center gap-2 text-xs font-semibold text-[#62527A]">
                                                    <Play size={14} />
                                                    تماشای آموزش
                                                </span>

                                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#62527A] transition group-hover:bg-[#62527A] group-hover:text-white">
                                                    <ArrowLeft size={15} />
                                                </span>
                                            </div>
                                        </div>
                                    </button>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-[#D8CBE8] bg-[#FBF9F6] p-10 text-center">
                            <Video size={28} className="mx-auto text-[#AFA0C8]" />
                            <p className="mt-3 text-sm text-[#827B88]">
                                هنوز ویدیوی منتخبی اضافه نشده است.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Video Library */}
            <section
                id="video-library"
                className="scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20"
            >
                <div className="mx-auto max-w-[1250px]">

                    <div className="mb-8">
                        <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[#62527A]">
                            <BookOpen size={16} />
                            کتابخانه ویدیویی
                        </div>

                        <h2 className="text-2xl font-black text-[#302B36] sm:text-3xl">
                            همه آموزش‌ها در یک‌جا
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-[#827B88]">
                            آموزش مورد نظر خود را جستجو کنید یا از دسته‌بندی‌ها استفاده نمایید.
                        </p>
                    </div>

                    {/* Search and Filters */}
                    <div className="mb-8 rounded-[24px] border border-[#EAE5EC] bg-white p-4 shadow-sm sm:p-5">
                        <div className="flex flex-col gap-5">
                            <div className="relative w-full">
                                <Search
                                    size={19}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#AFA0C8]"
                                />

                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(event) => setSearchQuery(event.target.value)}
                                    placeholder="نام آموزش یا موضوع مورد نظر را جستجو کنید..."
                                    className="w-full rounded-2xl border border-[#EAE5EC] bg-[#FBF9F6] py-4 pr-12 pl-4 text-sm text-[#302B36] outline-none transition placeholder:text-[#AAA3AE] focus:border-[#AFA0C8] focus:ring-4 focus:ring-[#AFA0C8]/10"
                                />

                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery("")}
                                        aria-label="پاک کردن جستجو"
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#96909A] hover:text-[#62527A]"
                                    >
                                        <X size={17} />
                                    </button>
                                )}
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {educationVideoCategories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setSelectedCategory(category.id)}
                                        className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${selectedCategory === category.id
                                                ? "bg-[#62527A] text-white shadow-md shadow-[#62527A]/15"
                                                : "bg-[#F5F2F7] text-[#62527A] hover:bg-[#EAE5EC]"
                                            }`}
                                    >
                                        {category.title}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Results Heading */}
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 className="text-base font-extrabold text-[#302B36]">
                                {selectedCategory === "all"
                                    ? "تمام ویدیوها"
                                    : getCategoryTitle(selectedCategory)}
                            </h3>
                            <p className="mt-1 text-xs text-[#96909A]">
                                آموزش‌های موجود در این بخش
                            </p>
                        </div>

                        <span className="rounded-full bg-[#62527A]/10 px-4 py-2 text-xs font-bold text-[#62527A]">
                            {filteredVideos.length} ویدیو
                        </span>
                    </div>

                    {/* Video Cards */}
                    {filteredVideos.length > 0 ? (
                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredVideos.map((video) => (
                                <article
                                    key={video.id}
                                    className="group overflow-hidden rounded-[22px] border border-[#EAE5EC] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(48,43,54,0.06)]"
                                >
                                    <button
                                        onClick={() => setActiveVideo(video)}
                                        className="block w-full text-right"
                                    >
                                        <div className="relative aspect-video overflow-hidden bg-[#EAE5EC]">
                                            <img
                                                src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                                                alt={video.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                            />

                                            <div className="absolute inset-0 flex items-center justify-center bg-[#302B36]/10 transition group-hover:bg-[#302B36]/25">
                                                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#62527A] shadow-lg transition group-hover:scale-110">
                                                    <Play size={20} fill="currentColor" />
                                                </span>
                                            </div>

                                            <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-lg bg-[#302B36]/70 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm">
                                                <Clock3 size={12} />
                                                {video.duration}
                                            </span>
                                        </div>

                                        <div className="p-5">
                                            <span className="text-[11px] font-bold text-[#587360]">
                                                {getCategoryTitle(video.category)}
                                            </span>

                                            <h3 className="mt-2 text-sm font-extrabold leading-8 text-[#302B36] transition group-hover:text-[#62527A]">
                                                {video.title}
                                            </h3>

                                            <p className="mt-2 line-clamp-2 text-xs leading-7 text-[#827B88]">
                                                {video.description}
                                            </p>

                                            <div className="mt-4 flex items-center justify-between border-t border-[#F0ECF5] pt-4">
                                                <span className="text-xs font-semibold text-[#62527A]">
                                                    مشاهده ویدیو
                                                </span>
                                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0ECF5] text-[#62527A] transition group-hover:bg-[#62527A] group-hover:text-white">
                                                    <ChevronLeft size={17} />
                                                </span>
                                            </div>
                                        </div>
                                    </button>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-[24px] border border-dashed border-[#D8CBE8] bg-white px-5 py-16 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
                                <Search size={26} />
                            </div>

                            <h3 className="mt-5 font-extrabold text-[#302B36]">
                                نتیجه‌ای پیدا نشد
                            </h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm leading-7 text-[#827B88]">
                                آموزش مورد نظر در این دسته‌بندی موجود نیست.
                                می‌توانید جستجو را تغییر دهید یا تمام ویدیوها را ببینید.
                            </p>

                            <button
                                onClick={() => {
                                    setSelectedCategory("all");
                                    setSearchQuery("");
                                }}
                                className="mt-6 rounded-xl bg-[#62527A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#514265]"
                            >
                                نمایش همه ویدیوها
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Video Player Modal */}
            {activeVideo && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#302B36]/90 p-3 backdrop-blur-sm sm:p-6"
                    onClick={() => setActiveVideo(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="پخش ویدیوی آموزشی"
                >
                    <div
                        className="w-full max-w-[950px] overflow-hidden rounded-[24px] bg-white shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
                            <div className="min-w-0">
                                <span className="text-[10px] font-bold text-[#62527A]">
                                    {getCategoryTitle(activeVideo.category)}
                                </span>

                                <h3 className="mt-1 truncate text-sm font-extrabold text-[#302B36] sm:text-base">
                                    {activeVideo.title}
                                </h3>
                            </div>

                            <button
                                onClick={() => setActiveVideo(null)}
                                aria-label="بستن ویدیو"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A] transition hover:bg-[#E6DFEE]"
                            >
                                <X size={20} />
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

                        <div className="p-5 sm:p-6">
                            <p className="text-sm leading-8 text-[#827B88]">
                                {activeVideo.description}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}