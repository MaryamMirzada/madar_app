
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock3, BookOpen } from "lucide-react";
import type { Article } from "../../app/data/articles.ts";

type ArticlesListProps = {
    articles: Article[];
};

export default function ArticlesList({ articles }: ArticlesListProps) {
    return (
        <section className="bg-[#FBF9F6] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
            <div className="mx-auto max-w-[1320px]" dir="rtl">

                {/* Section Heading */}
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="text-sm font-bold text-[#62527A]">
                            کتابخانه مادر
                        </span>

                        <h2 className="mt-2 text-2xl font-extrabold text-[#302B36] sm:text-3xl">
                            مقالات آموزشی
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-[#302B36]/60">
                            معلومات مفید برای سلامت مادر و کودک در هر مرحله
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-[#62527A]">
                        <BookOpen size={18} />
                        <span>
                            {articles.length} مقاله
                        </span>
                    </div>
                </div>

                {/* Articles Grid */}
                {articles.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {articles.map((article) => (
                            <article
                                key={article.id}
                                className="group overflow-hidden rounded-2xl border border-[#62527A]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#AFA0C8]/60 hover:shadow-[0_15px_40px_rgba(48,43,54,0.08)]"
                            >
                                {/* Article Image */}
                                <Link
                                    href={`/articles/${article.slug}`}
                                    className="relative block aspect-[16/10] overflow-hidden bg-[#EAE4EF]"
                                >
                                    <Image
                                        src={article.image}
                                        alt={article.imageAlt}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    <span className="absolute right-4 top-4 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-bold text-[#62527A] shadow-sm">
                                        {article.category}
                                    </span>
                                </Link>

                                {/* Article Content */}
                                <div className="p-5 sm:p-6">

                                    <div className="mb-3 flex items-center gap-2 text-xs text-[#302B36]/45">
                                        <Clock3 size={14} />
                                        <span>
                                            {article.readTime} دقیقه مطالعه
                                        </span>

                                        <span className="mx-1">•</span>

                                        <span>{article.date}</span>
                                    </div>

                                    <h3 className="line-clamp-2 min-h-[56px] text-lg font-extrabold leading-8 text-[#302B36] transition-colors group-hover:text-[#62527A]">
                                        <Link href={`/articles/${article.slug}`}>
                                            {article.title}
                                        </Link>
                                    </h3>

                                    <p className="mt-3 line-clamp-3 min-h-[78px] text-sm leading-[2] text-[#302B36]/60">
                                        {article.excerpt}
                                    </p>

                                    <div className="mt-5 border-t border-[#302B36]/5 pt-4">
                                        <Link
                                            href={`/articles/${article.slug}`}
                                            className="inline-flex items-center gap-2 text-sm font-bold text-[#62527A] transition-all duration-300 hover:gap-3"
                                        >
                                            ادامه مطلب
                                            <ArrowLeft size={17} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}

                    </div>
                ) : (
                    <div className="rounded-2xl border border-[#62527A]/10 bg-white px-6 py-16 text-center">
                        <BookOpen
                            size={36}
                            className="mx-auto text-[#AFA0C8]"
                        />

                        <h3 className="mt-4 text-lg font-bold text-[#302B36]">
                            مقاله‌ای پیدا نشد
                        </h3>

                        <p className="mt-2 text-sm text-[#302B36]/55">
                            موضوع دیگری را جستجو کنید.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
