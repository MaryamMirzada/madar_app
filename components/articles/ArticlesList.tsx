
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock3, BookOpen } from "lucide-react";
import type { Article } from "../../app/data/articles";

type ArticlesListProps = {
    articles: Article[];
};

export default function ArticlesList({ articles }: ArticlesListProps) {
    if (articles.length === 0) {
        return (
            <section className="bg-[#FBF9F6] px-5 py-20">
                <div className="mx-auto max-w-6xl text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#62527A]/10 text-[#62527A]">
                        <BookOpen size={30} />
                    </div>

                    <h2 className="mt-5 text-xl font-bold text-[#302B36]">
                        مقاله‌ای پیدا نشد
                    </h2>

                    <p className="mt-2 text-sm text-[#302B36]/60">
                        لطفاً عبارت دیگری را جستجو کنید.
                    </p>

                    <Link
                        href="/articles"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#514265]"
                    >
                        مشاهده همه مقالات
                        <ArrowLeft size={17} />
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-[#FBF9F6] px-5 py-12 md:py-16">
            <div className="mx-auto max-w-6xl">

                {/* Section heading */}
                <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="text-sm font-bold text-[#62527A]">
                            کتابخانه آموزشی مادر
                        </span>

                        <h2 className="mt-2 text-2xl font-bold text-[#302B36] md:text-3xl">
                            تازه‌ترین مقالات صحی
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-[#302B36]/60">
                            معلومات مفید و آموزشی برای سلامت مادر و کودک
                        </p>
                    </div>

                    <span className="w-fit rounded-full bg-white px-4 py-2 text-sm font-medium text-[#62527A]">
                        {articles.length} مقاله آموزشی
                    </span>
                </div>

                {/* Articles grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article) => (
                        <article
                            key={article.id}
                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#AFA0C8]/20 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#AFA0C8]/60 hover:shadow-[0_12px_35px_rgba(48,43,54,0.08)]"
                        >
                            {/* Article image */}
                            <Link
                                href={`/articles/${article.slug}`}
                                className="relative block aspect-[16/10] overflow-hidden bg-[#AFA0C8]/15"
                                aria-label={`مطالعه ${article.title}`}
                            >
                                <Image
                                    src={article.image}
                                    alt={article.imageAlt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                />

                                <span className="absolute right-4 top-4 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-bold text-[#62527A] shadow-sm">
                                    {article.category}
                                </span>
                            </Link>

                            {/* Article content */}
                            <div className="flex flex-1 flex-col p-5">

                                {/* Date and reading time */}
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#302B36]/50">
                                    <span className="flex items-center gap-1.5">
                                        <CalendarDays size={14} />
                                        {article.date}
                                    </span>

                                    <span className="flex items-center gap-1.5">
                                        <Clock3 size={14} />
                                        {article.readTime} دقیقه مطالعه
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="mt-4 line-clamp-2 min-h-[3.5rem] text-lg font-bold leading-7 text-[#302B36] transition-colors group-hover:text-[#62527A]">
                                    <Link href={`/articles/${article.slug}`}>
                                        {article.title}
                                    </Link>
                                </h3>

                                {/* Excerpt */}
                                <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#302B36]/65">
                                    {article.excerpt}
                                </p>

                                {/* Read more button */}
                                <div className="mt-auto pt-6">
                                    <Link
                                        href={`/articles/${article.slug}`}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#62527A]/20 bg-[#62527A]/5 px-4 py-3 text-sm font-bold text-[#62527A] transition hover:border-[#62527A] hover:bg-[#62527A] hover:text-white"
                                    >
                                        مطالعه مقاله
                                        <ArrowLeft size={17} />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
