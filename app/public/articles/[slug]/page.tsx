
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowRight,
    CalendarDays,
    Clock3,
    BookOpen,
} from "lucide-react";
import { articles } from '../../../data/articles';

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function ArticleDetailPage({ params }: Props) {
    const { slug } = await params;

    const article = articles.find((item) => item.slug === slug);

    if (!article) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#FBF9F6] pb-16">

            {/* Header */}
            <section className="bg-white">
                <div className="mx-auto max-w-5xl px-5 py-10 md:py-14">

                    <Link
                        href="/articles"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[#62527A] hover:opacity-70"
                    >
                        <ArrowRight size={18} />
                        بازگشت به مقالات
                    </Link>

                    <span className="inline-block rounded-lg bg-[#AFA0C8]/20 px-3 py-2 text-xs font-bold text-[#62527A]">
                        {article.category}
                    </span>

                    <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-[1.7] text-[#302B36] md:text-4xl">
                        {article.title}
                    </h1>

                    <p className="mt-5 max-w-3xl text-base leading-8 text-[#302B36]/65">
                        {article.excerpt}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[#302B36]/50">
                        <span className="flex items-center gap-2">
                            <CalendarDays size={16} />
                            {article.date}
                        </span>

                        <span className="flex items-center gap-2">
                            <Clock3 size={16} />
                            {article.readTime} دقیقه مطالعه
                        </span>
                    </div>
                </div>
            </section>

            {/* Article image */}
            <section className="mx-auto max-w-5xl px-5 pt-9">
                <div className="relative aspect-[16/8] overflow-hidden rounded-2xl bg-[#AFA0C8]/15">
                    <Image
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 960px"
                        className="object-cover"
                    />
                </div>
            </section>

            {/* Article content */}
            <section className="mx-auto max-w-4xl px-5 pt-12">
                <div className="mb-8 flex items-center gap-3">
                    <div className="rounded-xl bg-[#62527A]/10 p-3 text-[#62527A]">
                        <BookOpen size={22} />
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-[#302B36]">
                            محتوای مقاله
                        </h2>
                        <p className="mt-1 text-sm text-[#302B36]/50">
                            معلومات و راهنمای آموزشی
                        </p>
                    </div>
                </div>

                <article className="rounded-2xl border border-[#AFA0C8]/20 bg-white p-6 md:p-10">
                    <div className="space-y-6">
                        {article.content.map((item, index) => (
                            item.type === "heading" ? (
                                <h2
                                    key={index}
                                    className="border-r-4 border-[#62527A] pr-4 pt-2 text-xl font-bold leading-9 text-[#302B36]"
                                >
                                    {item.text}
                                </h2>
                            ) : (
                                <p
                                    key={index}
                                    className="text-[15px] leading-9 text-[#302B36]/75"
                                >
                                    {item.text}
                                </p>
                            )
                        ))}
                    </div>
                </article>

                {/* Medical disclaimer */}
                <div className="mt-8 rounded-2xl border border-[#9EB7A5]/40 bg-[#9EB7A5]/10 p-5">
                    <p className="text-sm font-bold text-[#302B36]">
                        یادآوری صحی
                    </p>
                    <p className="mt-2 text-sm leading-8 text-[#302B36]/70">
                        این مقاله برای افزایش آگاهی صحی تهیه شده است و جایگزین
                        معاینه، تشخیص یا مشوره اختصاصی داکتر نیست. برای مشکلات
                        صحی و علایم هشدار به مرکز صحی مراجعه کنید.
                    </p>
                </div>

                <div className="mt-8">
                    <Link
                        href="/articles"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-6 py-3 font-bold text-white transition hover:bg-[#514265]"
                    >
                        <ArrowRight size={18} />
                        بازگشت به فهرست مقالات
                    </Link>
                </div>
            </section>
        </main>
    );
}
