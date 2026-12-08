
import Link from "next/link";
import {
    ArrowLeft,
    BookOpen,
    Search,
    Heart,
    Baby,
    CalendarHeart,
    Stethoscope,
} from "lucide-react";

const categories = [
    { title: "دوران بارداری", icon: CalendarHeart, href: "#pregnancy" },
    { title: "زایمان", icon: Heart, href: "#birth" },
    { title: "شیردهی", icon: Baby, href: "#breastfeeding" },
    { title: "سلامت طفل", icon: Stethoscope, href: "#child-health" },
];

export default function ArticlesHero() {
    return (
        <section className="relative overflow-hidden bg-[#FBF9F6]">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -top-40 left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-[#AFA0C8]/15 blur-3xl" />

            <div className="relative mx-auto max-w-[1100px] px-6 pb-20 pt-16 sm:px-10 sm:pb-24 sm:pt-20 lg:px-14 lg:pb-28 lg:pt-24">

                <div
                    dir="rtl"
                    className="mx-auto flex max-w-[850px] flex-col items-center text-center"
                >

                    {/* Label */}
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white/70 px-4 py-2">
                        <BookOpen
                            size={16}
                            className="text-[#62527A]"
                        />
                        <span className="text-sm font-semibold text-[#62527A]">
                            کتابخانهٔ آگاهی مادر
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-[36px] font-extrabold leading-[1.7] tracking-tight text-[#302B36] sm:text-[46px] lg:text-[56px]">
                        آگاهی امروز،
                        <span className="block text-[#62527A]">
                            سلامت فردا
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-4 max-w-[650px] text-[15px] leading-[2.3] text-[#302B36]/65 sm:text-base">
                        معلومات و مقالات آموزشی دربارهٔ سلامت مادر و کودک را
                        بخوانید و با آگاهی بیشتر، هر مرحله از مادر شدن را
                        با اطمینان سپری کنید.
                    </p>

                    {/* Search Box */}
                    <form
                        action="/articles"
                        method="GET"
                        className="mt-9 flex w-full max-w-[680px] items-center gap-2 rounded-2xl border border-[#62527A]/15 bg-white p-2 shadow-[0_12px_40px_rgba(48,43,54,0.07)] transition-all duration-300 focus-within:border-[#62527A]/50 focus-within:shadow-[0_12px_40px_rgba(98,82,122,0.12)]"
                    >
                        <Search
                            size={22}
                            className="mr-3 shrink-0 text-[#62527A]/65"
                        />

                        <input
                            type="search"
                            name="search"
                            placeholder="عنوان مقاله یا موضوع مورد نظر خود را جستجو کنید..."
                            className="min-w-0 flex-1 bg-transparent px-2 py-3.5 text-right text-sm text-[#302B36] outline-none placeholder:text-[#302B36]/35 sm:text-[15px]"
                        />

                        <button
                            type="submit"
                            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#62527A] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#514265] sm:px-7"
                        >
                            جستجو
                            <ArrowLeft size={17} />
                        </button>
                    </form>

                </div>
            </div>

            {/* Bottom Border */}
            <div className="h-px w-full bg-gradient-to-l from-transparent via-[#AFA0C8]/50 to-transparent" />

        </section>
    );
}
