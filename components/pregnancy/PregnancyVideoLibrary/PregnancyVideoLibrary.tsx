
"use client";

import { useState } from "react";
import {
    Play,
    X,
    Video,
    Clock3,
    ExternalLink,
    Captions,
} from "lucide-react";

type PregnancyVideo = {
    id: string;
    title: string;
    description: string;
    youtubeId: string;
    channel: string;
    duration: string;
    fromWeek: number;
    toWeek: number;
    category: string;
    accent: string;
};

const VIDEOS: PregnancyVideo[] = [
    {
        id: "healthy-pregnancy",
        title: "بارداری سالم و ولادت مصون",
        description:
            "آشنایی با مراقبت‌های دوران بارداری، نشانه‌های هشداردهنده و نکات مهم برای داشتن ولادت مصون.",
        youtubeId: "6lvhAPOcoMk",
        channel: "سازمان جهانی صحت (WHO)",
        duration: "۵ دقیقه",
        fromWeek: 1,
        toWeek: 40,
        category: "مراقبت عمومی",
        accent: "#62527A",
    },
    {
        id: "pregnancy-nutrition",
        title: "تغذیهٔ سالم در دوران بارداری",
        description:
            "آشنایی با اهمیت تغذیهٔ مناسب، مواد غذایی مفید، نوشیدن آب و نقش تغذیه در رشد جنین.",
        youtubeId: "0BrxCY89_uQ",
        channel: "Stanford Center for Health Education",
        duration: "آموزشی",
        fromWeek: 1,
        toWeek: 40,
        category: "تغذیه",
        accent: "#668873",
    },
    {
        id: "antenatal-care",
        title: "معاینات و مراقبت‌های دوران بارداری",
        description:
            "آشنایی با معاینات دوره‌ای، آزمایش‌ها، فشار خون، رشد جنین و پیگیری وضعیت مادر.",
        youtubeId: "Gec046-Upb4",
        channel: "Dr. Fernanda Torras",
        duration: "۲۶ دقیقه",
        fromWeek: 1,
        toWeek: 40,
        category: "معاینات بارداری",
        accent: "#A16C82",
    },
];

function getThumbnail(id: string) {
    return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

export default function PregnancyVideoLibrary({
    gestationalWeek,
}: {
    gestationalWeek: number;
}) {
    const [selectedVideo, setSelectedVideo] =
        useState<PregnancyVideo | null>(null);

    const recommendedVideos = VIDEOS.filter(
        (video) =>
            gestationalWeek >= video.fromWeek &&
            gestationalWeek <= video.toWeek
    );

    const visibleVideos = recommendedVideos.length
        ? recommendedVideos
        : VIDEOS;

    return (
        <>
            <section
                dir="rtl"
                className="rounded-[26px] border border-[#EEEAF0] bg-white p-5 shadow-sm sm:p-7"
            >
                <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
                            <Video size={22} />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-[#302B36]">
                                ویدیوهای آموزشی بارداری
                            </h2>

                            <p className="mt-1 text-sm text-[#88818E]">
                                آموزش‌های تصویری برای مراقبت بهتر از مادر و جنین
                            </p>
                        </div>
                    </div>

                    <span className="w-fit rounded-full bg-[#F0ECF5] px-3 py-2 text-xs font-semibold text-[#62527A]">
                        {visibleVideos.length} ویدیوی آموزشی
                    </span>
                </div>

                <div className="mb-5 rounded-2xl bg-[#F7F4FA] p-4">
                    <div className="flex items-center gap-2 text-[#62527A]">
                        <Captions size={18} />

                        <p className="text-sm font-bold">
                            پیشنهاد ویدیو بر اساس هفتهٔ حمل
                        </p>
                    </div>

                    <p className="mt-2 text-xs leading-6 text-[#88818E]">
                        ویدیوهای آموزشی متناسب با مرحلهٔ بارداری شما
                        نمایش داده می‌شوند. برای فعال‌کردن ترجمه،
                        از تنظیمات زیرنویس یوتیوب استفاده کنید.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {visibleVideos.map((video) => (
                        <button
                            key={video.id}
                            type="button"
                            onClick={() => setSelectedVideo(video)}
                            className="group overflow-hidden rounded-2xl border border-[#EEEAF0] bg-white text-right transition hover:-translate-y-1 hover:border-[#CFC4DA] hover:shadow-md"
                        >
                            <div className="relative aspect-video overflow-hidden bg-[#F0ECF5]">
                                <img
                                    src={getThumbnail(video.youtubeId)}
                                    alt={video.title}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    loading="lazy"
                                />

                                <div className="absolute inset-0 flex items-center justify-center bg-[#302B36]/20 transition group-hover:bg-[#302B36]/35">
                                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#62527A] shadow-lg transition group-hover:scale-110">
                                        <Play
                                            size={25}
                                            fill="currentColor"
                                        />
                                    </span>
                                </div>

                                <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold text-[#62527A]">
                                    {video.category}
                                </span>
                            </div>

                            <div className="p-4">
                                <h3 className="font-bold leading-7 text-[#302B36]">
                                    {video.title}
                                </h3>

                                <p className="mt-2 line-clamp-3 text-xs leading-6 text-[#88818E]">
                                    {video.description}
                                </p>

                                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F0ECF2] pt-3">
                                    <span className="text-[11px] text-[#99929E]">
                                        {video.channel}
                                    </span>

                                    <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#62527A]">
                                        مشاهده
                                        <Play size={13} />
                                    </span>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#FBF9F6] p-3 text-xs leading-6 text-[#88818E]">
                    <ExternalLink
                        size={16}
                        className="mt-1 shrink-0 text-[#62527A]"
                    />

                    <p>
                        ویدیوها از یوتیوب نمایش داده می‌شوند.
                        برای پخش آن‌ها به اینترنت نیاز است و ممکن است
                        بعضی ویدیوها در برخی کشورها در دسترس نباشند.
                    </p>
                </div>
            </section>

            {selectedVideo && (
                <div
                    dir="rtl"
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#211D27]/80 p-3 backdrop-blur-sm sm:p-6"
                    onClick={() => setSelectedVideo(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={selectedVideo.title}
                        className="max-h-[95vh] w-full max-w-4xl overflow-y-auto rounded-[24px] bg-white shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
                            <div>
                                <h3 className="font-bold text-[#302B36]">
                                    {selectedVideo.title}
                                </h3>

                                <p className="mt-1 text-xs text-[#88818E]">
                                    {selectedVideo.channel}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedVideo(null)}
                                aria-label="بستن ویدیو"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F4FA] text-[#62527A] transition hover:bg-[#EEE8F4]"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        <div className="aspect-video w-full bg-black">
                            <iframe
                                key={selectedVideo.youtubeId}
                                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0`}
                                title={selectedVideo.title}
                                className="h-full w-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>

                        <div className="p-4 sm:p-6">
                            <p className="text-sm leading-7 text-[#62527A]">
                                {selectedVideo.description}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                <span className="flex items-center gap-2 text-xs text-[#88818E]">
                                    <Clock3 size={15} />
                                    {selectedVideo.duration}
                                </span>

                                <a
                                    href={`https://www.youtube.com/watch?v=${selectedVideo.youtubeId}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 rounded-xl border border-[#E8E2EB] px-4 py-2.5 text-xs font-semibold text-[#62527A] transition hover:bg-[#F7F4FA]"
                                >
                                    بازکردن در یوتیوب
                                    <ExternalLink size={15} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
