
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import { articles } from "../../app/data/articles";

export default function ArticlesSection() {
    const featuredArticles = articles
        .filter((article) => article.featured)
        .slice(0, 3);

    return (
        <section className="bg-[#FBF9F6] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-[1200px]">

                {/* Section Header */}
                <div
                    dir="rtl"
                    className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
                >
                    <div>
                        <span className="mb-3 block text-sm font-semibold text-[#62527A]">
                            برای مطالعه بیشتر
                        </span>

                        <h2 className="text-2xl font-extrabold leading-relaxed text-[#302B36] sm:text-3xl">
                            مقاله‌های پیشنهادی
                        </h2>

                        <p className="mt-2 max-w-[450px] text-sm leading-7 text-[#827B88]">
                            مطالب آموزشی و کاربردی برای آگاهی و مراقبت بهتر از
                            سلامت مادر و کودک.
                        </p>
                    </div>

                    <Link
                        href="/articles"
                        className="
                            inline-flex w-fit shrink-0 items-center gap-2
                            rounded-xl border border-[#AFA0C8]
                            px-5 py-3 text-sm font-bold
                            text-[#62527A]
                            transition-all duration-200
                            hover:bg-[#62527A] hover:text-white
                        "
                    >
                        دیدن همه مقالات
                        <ArrowLeft size={17} />
                    </Link>
                </div>

                {/* Featured Articles */}
                <div
                    dir="rtl"
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
                >
                    {featuredArticles.map((article) => (
                        <article
                            key={article.id}
                            className="
                                group flex h-full flex-col
                                overflow-hidden rounded-[22px]
                                border border-[#EAE5EC]
                                bg-white
                                transition-all duration-300
                                hover:-translate-y-1
                                hover:border-[#D8CBE8]
                                hover:shadow-[0_14px_35px_rgba(48,43,54,0.08)]
                            "
                        >
                            {/* Article Image */}
                            <Link
                                href={`/articles/${article.slug}`}
                                className="
                                    relative mx-4 mt-4 block
                                    aspect-[16/9] overflow-hidden
                                    rounded-[15px] bg-[#F0ECF5]
                                "
                            >
                                <Image
                                    src={article.image}
                                    alt={article.imageAlt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="
                                        object-cover
                                        transition-transform duration-500
                                        group-hover:scale-105
                                    "
                                />
                            </Link>

                            {/* Article Content */}
                            <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6">

                                <span className="
                                    mb-3 w-fit rounded-full
                                    bg-[#EDF3EE] px-3 py-1.5
                                    text-[11px] font-semibold text-[#617B68]
                                ">
                                    {article.category}
                                </span>

                                <h3 className="
                                    text-[17px] font-bold leading-[1.9]
                                    text-[#302B36]
                                    transition-colors duration-200
                                    group-hover:text-[#62527A]
                                ">
                                    {article.title}
                                </h3>

                                <p className="
                                    mt-2 line-clamp-3 text-sm leading-[2]
                                    text-[#827B88]
                                ">
                                    {article.excerpt}
                                </p>

                                {/* Read Time */}
                                <div className="
                                    mt-5 flex items-center gap-2
                                    text-xs text-[#96909A]
                                ">
                                    <Clock3 size={15} />
                                    <span>{article.readTime} دقیقه مطالعه</span>
                                </div>

                                {/* Read More */}
                                <div className="mt-auto pt-5">
                                    <Link
                                        href={`/articles/${article.slug}`}
                                        className="
                                            flex items-center justify-between
                                            border-t border-[#F0ECF5]
                                            pt-4 text-sm font-bold
                                            text-[#62527A]
                                            transition-colors
                                            hover:text-[#514265]
                                        "
                                    >
                                        <span>مطالعه مقاله</span>

                                        <ArrowLeft
                                            size={17}
                                            className="
                                                transition-transform duration-200
                                                group-hover:-translate-x-1
                                            "
                                        />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}

                    {featuredArticles.length === 0 && (
                        <div className="col-span-full rounded-2xl border border-[#EAE5EC] bg-white p-8 text-center">
                            <p className="text-sm text-[#827B88]">
                                در حال حاضر مقاله پیشنهادی موجود نیست.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
