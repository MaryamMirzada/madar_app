
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  Heart,
  Baby,
  Apple,
  Activity,
  Stethoscope,
  PlayCircle,
  FileText,
  BookMarked,
  ArrowLeft,
  ArrowUpLeft,
  Clock3,
  Sparkles,
  X,
  ShieldCheck,
  HeartPulse,
  Users,
  CalendarDays,
  ChevronLeft,
  Library,
  GraduationCap,
  Bookmark,
  type LucideIcon,
} from "lucide-react";

type Category = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bg: string;
};

type Resource = {
  id: number;
  title: string;
  description: string;
  category: string;
  type: "مقاله" | "راهنما" | "ویدیو";
  readTime: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  href: string;
  featured?: boolean;
};

const categories: Category[] = [
  {
    id: "pregnancy",
    title: "دوران بارداری",
    description: "آگاهی و مراقبت در ماه‌های بارداری",
    icon: HeartPulse,
    color: "#62527A",
    bg: "#F0ECF5",
  },
  {
    id: "mother",
    title: "صحت مادر",
    description: "سلامت جسمی و روانی مادر",
    icon: Heart,
    color: "#A36D83",
    bg: "#F8EDF1",
  },
  {
    id: "birth",
    title: "زایمان و پس از آن",
    description: "آمادگی برای زایمان و مراقبت‌های بعدی",
    icon: Activity,
    color: "#728F7C",
    bg: "#EDF3EF",
  },
  {
    id: "breastfeeding",
    title: "شیردهی و تغذیه نوزاد",
    description: "آموزش شیردهی و تغذیه مناسب نوزاد",
    icon: Baby,
    color: "#A27C55",
    bg: "#F6F0E8",
  },
  {
    id: "newborn",
    title: "مراقبت از نوزاد",
    description: "مراقبت‌های روزهای نخست زندگی",
    icon: Baby,
    color: "#6F8D9A",
    bg: "#EDF3F5",
  },
  {
    id: "child",
    title: "رشد و صحت کودک",
    description: "رشد، واکسین و تغذیه سالم کودک",
    icon: Apple,
    color: "#78916F",
    bg: "#EFF3EB",
  },
  {
    id: "prevention",
    title: "پیشگیری و آگاهی",
    description: "شناخت علایم خطر و پیشگیری از بیماری‌ها",
    icon: ShieldCheck,
    color: "#8C789E",
    bg: "#F1EDF5",
  },
];

const resources: Resource[] = [
  {
    id: 1,
    title: "مراقبت‌های ضروری در دوران بارداری",
    description:
      "با مراقبت‌های صحی، معاینات منظم و عادت‌های سالم در دوران بارداری آشنا شوید.",
    category: "pregnancy",
    type: "مقاله",
    readTime: "۶ دقیقه مطالعه",
    icon: HeartPulse,
    color: "#62527A",
    bg: "#F0ECF5",
    href: "/articles",
    featured: true,
  },
  {
    id: 2,
    title: "تغذیه سالم برای مادر",
    description:
      "مواد غذایی مورد نیاز مادر و اهمیت تغذیه متوازن در دوران بارداری و پس از زایمان.",
    category: "mother",
    type: "راهنما",
    readTime: "۵ دقیقه مطالعه",
    icon: Apple,
    color: "#78916F",
    bg: "#EFF3EB",
    href: "/mother-health",
    featured: true,
  },
  {
    id: 3,
    title: "آمادگی برای زایمان",
    description:
      "چگونه برای روز زایمان آماده شویم و چه وسایلی را از پیش تهیه کنیم؟",
    category: "birth",
    type: "مقاله",
    readTime: "۷ دقیقه مطالعه",
    icon: CalendarDays,
    color: "#728F7C",
    bg: "#EDF3EF",
    href: "/articles",
  },
  {
    id: 4,
    title: "مراقبت از بند ناف نوزاد",
    description:
      "نکات مهم برای پاک و خشک نگه‌داشتن بند ناف و شناخت علایم عفونت.",
    category: "newborn",
    type: "راهنما",
    readTime: "۴ دقیقه مطالعه",
    icon: Baby,
    color: "#6F8D9A",
    bg: "#EDF3F5",
    href: "/newborn-care",
    featured: true,
  },
  {
    id: 5,
    title: "شیردهی سالم و درست",
    description:
      "نکات ابتدایی شیردهی، وضعیت مناسب مادر و نشانه‌های دریافت شیر کافی توسط نوزاد.",
    category: "breastfeeding",
    type: "مقاله",
    readTime: "۶ دقیقه مطالعه",
    icon: Heart,
    color: "#A27C55",
    bg: "#F6F0E8",
    href: "/articles",
  },
  {
    id: 6,
    title: "واکسین‌های ضروری کودک",
    description:
      "اهمیت واکسین و پیگیری به‌موقع واکسین‌های دوره کودکی.",
    category: "child",
    type: "راهنما",
    readTime: "۵ دقیقه مطالعه",
    icon: ShieldCheck,
    color: "#78916F",
    bg: "#EFF3EB",
    href: "/articles",
  },
  {
    id: 7,
    title: "شناخت علایم خطر در دوران بارداری",
    description:
      "با علایمی آشنا شوید که نیاز به بررسی فوری توسط داکتر یا قابله دارند.",
    category: "prevention",
    type: "مقاله",
    readTime: "۵ دقیقه مطالعه",
    icon: Stethoscope,
    color: "#8C789E",
    bg: "#F1EDF5",
    href: "/articles",
  },
  {
    id: 8,
    title: "سلامت روان مادر پس از زایمان",
    description:
      "اهمیت حمایت عاطفی، استراحت و توجه به تغییرات روحی مادر پس از زایمان.",
    category: "mother",
    type: "مقاله",
    readTime: "۷ دقیقه مطالعه",
    icon: Heart,
    color: "#A36D83",
    bg: "#F8EDF1",
    href: "/mother-health",
  },
  {
    id: 9,
    title: "خواب ایمن نوزاد",
    description:
      "چگونه محیط خواب نوزاد را امن و مناسب آماده کنیم؟",
    category: "newborn",
    type: "راهنما",
    readTime: "۴ دقیقه مطالعه",
    icon: Baby,
    color: "#6F8D9A",
    bg: "#EDF3F5",
    href: "/newborn-care",
  },
  {
    id: 10,
    title: "رشد و تکامل کودک در سال نخست",
    description:
      "آشنایی با مراحل مهم رشد و نشانه‌هایی که باید به آن‌ها توجه شود.",
    category: "child",
    type: "مقاله",
    readTime: "۸ دقیقه مطالعه",
    icon: Activity,
    color: "#78916F",
    bg: "#EFF3EB",
    href: "/articles",
  },
  {
    id: 11,
    title: "معاینات پس از زایمان",
    description:
      "چرا مادر پس از زایمان به معاینات صحی و پیگیری وضعیت جسمی نیاز دارد؟",
    category: "birth",
    type: "راهنما",
    readTime: "۵ دقیقه مطالعه",
    icon: Stethoscope,
    color: "#728F7C",
    bg: "#EDF3EF",
    href: "/mother-health",
  },
  {
    id: 12,
    title: "آموزش مراقبت‌های روزانه نوزاد",
    description:
      "با اصول ابتدایی پاکی، لباس، محیط امن و توجه به نیازهای نوزاد آشنا شوید.",
    category: "newborn",
    type: "ویدیو",
    readTime: "آموزش ویدیویی",
    icon: PlayCircle,
    color: "#6F8D9A",
    bg: "#EDF3F5",
    href: "/videos",
    featured: true,
  },
];

export default function LibraryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("همه");
  const [selectedResource, setSelectedResource] =
    useState<Resource | null>(null);

  const filteredResources = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesCategory =
        activeCategory === "all" ||
        resource.category === activeCategory;

      const matchesType =
        activeType === "همه" || resource.type === activeType;

      const matchesSearch =
        !normalizedSearch ||
        resource.title.toLowerCase().includes(normalizedSearch) ||
        resource.description.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesType && matchesSearch;
    });
  }, [activeCategory, activeType, search]);

  const featuredResources = resources.filter(
    (resource) => resource.featured
  );

  const selectedCategory = categories.find(
    (category) => category.id === activeCategory
  );

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#FBF9F6] text-[#302B36]"
    >
      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-14 pt-12 sm:px-8 lg:pb-20 lg:pt-16">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#AFA0C8]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-7 flex items-center gap-2 text-sm text-[#81788A]">
            <Library size={17} />
            <span>خانه</span>
            <ChevronLeft size={15} />
            <span className="text-[#62527A]">کتاب‌خانه</span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white/70 px-4 py-2 text-sm text-[#62527A]">
                <Sparkles size={16} />
                <span>دانش و آگاهی برای مادران آگاه</span>
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-[1.7] tracking-tight sm:text-4xl lg:text-5xl">
                کتاب‌خانه صحت
                <span className="text-[#62527A]"> مادر و کودک</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-[#77717D] sm:text-lg">
                مجموعه‌ای از مقاله‌ها، راهنماها و آموزش‌های صحی
                برای همراهی شما از دوران بارداری تا مراقبت از کودک.
                هر روز چیزی تازه بیاموزید و با آگاهی بیشتر از خود
                و خانواده‌تان مراقبت کنید.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#all-resources"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#62527A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#514265]"
                >
                  مشاهده منابع
                  <ArrowLeft size={17} />
                </a>

                <a
                  href="#categories"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#DCD5E5] bg-white px-6 py-3.5 text-sm font-semibold text-[#62527A] transition hover:bg-[#F2EEF6]"
                >
                  دسته‌بندی موضوعات
                  <ArrowUpLeft size={17} />
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-7">
                <div>
                  <p className="text-2xl font-bold text-[#62527A]">
                    {resources.length}+
                  </p>
                  <p className="mt-1 text-xs text-[#89818E]">
                    منبع آموزشی
                  </p>
                </div>
                <div className="h-11 w-px bg-[#E5DFE9]" />
                <div>
                  <p className="text-2xl font-bold text-[#62527A]">
                    {categories.length}
                  </p>
                  <p className="mt-1 text-xs text-[#89818E]">
                    دسته‌بندی صحی
                  </p>
                </div>
                <div className="h-11 w-px bg-[#E5DFE9]" />
                <div>
                  <p className="text-2xl font-bold text-[#62527A]">
                    ۲۴/۷
                  </p>
                  <p className="mt-1 text-xs text-[#89818E]">
                    دسترسی به آموزش
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -right-5 top-8 h-24 w-24 rounded-full bg-[#AFA0C8]/30 blur-2xl" />
              <div className="absolute -bottom-5 left-3 h-28 w-28 rounded-full bg-[#9EB7A5]/30 blur-2xl" />

              <div className="relative rounded-[2rem] border border-white bg-white/80 p-5 shadow-[0_20px_70px_rgba(72,57,91,0.09)] backdrop-blur-sm sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#62527A]">
                      یادگیری با مادر
                    </p>
                    <p className="mt-1 text-xs text-[#98909C]">
                      آگاهی، مراقبت، زندگی سالم
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F0ECF5] p-3 text-[#62527A]">
                    <BookOpen size={25} />
                  </div>
                </div>

                <div className="mt-7 space-y-3">
                  <div className="rounded-2xl bg-[#F5F1F8] p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-white p-3 text-[#62527A]">
                        <HeartPulse size={21} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">
                          صحت مادر
                        </p>
                        <p className="mt-1 text-xs text-[#8C8492]">
                          مراقبت از سلامت جسم و روان
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F0F4F0] p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-white p-3 text-[#728F7C]">
                        <Baby size={21} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">
                          مراقبت از نوزاد
                        </p>
                        <p className="mt-1 text-xs text-[#8C8492]">
                          آغاز یک زندگی سالم
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#F8F1EA] p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-white p-3 text-[#A27C55]">
                        <GraduationCap size={21} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">
                          آموزش و آگاهی
                        </p>
                        <p className="mt-1 text-xs text-[#8C8492]">
                          دانش برای تصمیم‌های بهتر
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#EAE5EE] px-4 py-3 text-xs text-[#77717D]">
                  <ShieldCheck size={17} className="text-[#728F7C]" />
                  محتوای آموزشی برای افزایش آگاهی صحی
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="relative z-10 mx-auto -mt-2 max-w-7xl px-5 sm:px-8">
        <div className="rounded-3xl border border-[#ECE6F0] bg-white p-4 shadow-[0_12px_40px_rgba(72,57,91,0.06)] sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9A91A2]"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="موضوع مورد نظر خود را جست‌وجو کنید..."
                className="h-14 w-full rounded-2xl border border-[#EAE5EE] bg-[#FBFAFC] pr-12 pl-4 text-sm text-[#302B36] outline-none transition placeholder:text-[#A39BAA] focus:border-[#AFA0C8] focus:bg-white focus:ring-4 focus:ring-[#AFA0C8]/15"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="پاک کردن جست‌وجو"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#958B9E] hover:text-[#62527A]"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#89818E]">
              <BookMarked size={17} className="text-[#62527A]" />
              جست‌وجو در منابع آموزشی
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section
        id="categories"
        className="mx-auto max-w-7xl scroll-mt-8 px-5 py-16 sm:px-8 lg:py-20"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-wide text-[#9A89B0]">
              موضوعات کتاب‌خانه
            </p>
            <h2 className="text-2xl font-bold sm:text-3xl">
              از کجا شروع کنیم؟
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#89818E]">
              موضوع مورد علاقه خود را انتخاب کنید و منابع مربوط به آن را ببینید.
            </p>
          </div>

          <span className="rounded-full bg-[#F0ECF5] px-4 py-2 text-xs font-semibold text-[#62527A]">
            {categories.length} دسته‌بندی
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => {
                  setActiveCategory(isActive ? "all" : category.id);
                  setActiveType("همه");
                  document
                    .getElementById("all-resources")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group rounded-3xl border p-5 text-right transition duration-300 hover:-translate-y-1 hover:shadow-lg ${isActive
                    ? "border-[#62527A] bg-[#F4F0F8] shadow-md"
                    : "border-[#EEE9F0] bg-white hover:border-[#D8CDE3]"
                  }`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className="rounded-2xl p-3.5 transition group-hover:scale-105"
                    style={{
                      backgroundColor: category.bg,
                      color: category.color,
                    }}
                  >
                    <Icon size={23} />
                  </div>
                  <ArrowUpLeft
                    size={18}
                    className="text-[#B5ACBC] transition group-hover:-translate-x-1 group-hover:text-[#62527A]"
                  />
                </div>

                <h3 className="mt-5 text-base font-bold">
                  {category.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#8B8491]">
                  {category.description}
                </p>
                <div className="mt-5 flex items-center gap-1 text-xs font-semibold text-[#62527A]">
                  مشاهده منابع
                  <ChevronLeft size={15} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured resources */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#9A89B0]">
                پیشنهادهای کتاب‌خانه
              </p>
              <h2 className="text-2xl font-bold sm:text-3xl">
                منابع منتخب
              </h2>
              <p className="mt-3 text-sm text-[#89818E]">
                برای شروع، این مطالب آموزشی را ببینید.
              </p>
            </div>
            <a
              href="#all-resources"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#62527A] hover:text-[#40344F]"
            >
              همه منابع
              <ArrowLeft size={17} />
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredResources.map((resource) => {
              const Icon = resource.icon;

              return (
                <article
                  key={resource.id}
                  className="group overflow-hidden rounded-3xl border border-[#EEE9F0] bg-[#FBF9F6] transition hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(72,57,91,0.09)]"
                >
                  <div
                    className="relative flex h-40 items-center justify-center"
                    style={{ backgroundColor: resource.bg }}
                  >
                    <div className="rounded-[1.6rem] bg-white/80 p-6 shadow-sm">
                      <Icon
                        size={42}
                        strokeWidth={1.5}
                        style={{ color: resource.color }}
                      />
                    </div>
                    <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#62527A]">
                      {resource.type}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="min-h-[52px] text-sm font-bold leading-7 transition group-hover:text-[#62527A]">
                      {resource.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 min-h-[48px] text-xs leading-6 text-[#89818E]">
                      {resource.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#ECE6F0] pt-4">
                      <span className="flex items-center gap-1.5 text-[11px] text-[#9A929E]">
                        <Clock3 size={14} />
                        {resource.readTime}
                      </span>
                      <button
                        onClick={() => setSelectedResource(resource)}
                        className="flex items-center gap-1 text-xs font-semibold text-[#62527A] hover:gap-2"
                      >
                        جزئیات
                        <ArrowLeft size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* All resources */}
      <section
        id="all-resources"
        className="mx-auto max-w-7xl scroll-mt-8 px-5 py-16 sm:px-8 lg:py-20"
      >
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold text-[#9A89B0]">
            مجموعه آموزشی مادر
          </p>
          <h2 className="text-2xl font-bold sm:text-3xl">
            تمام منابع آموزشی
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#89818E]">
            مقاله‌ها، راهنماها و ویدیوهای آموزشی را در یک‌جا پیدا کنید.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-7 flex flex-col gap-4 rounded-3xl border border-[#EEE9F0] bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {["همه", "مقاله", "راهنما", "ویدیو"].map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${activeType === type
                      ? "bg-[#62527A] text-white"
                      : "bg-[#F5F2F7] text-[#777080] hover:bg-[#EDE7F2]"
                    }`}
                >
                  {type === "همه" ? "همه منابع" : type}
                </button>
              ))}
            </div>

            <span className="text-xs text-[#918A97]">
              {filteredResources.length} منبع پیدا شد
            </span>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-[#F0ECF2] pt-4">
            <button
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-3.5 py-2 text-[11px] font-medium transition ${activeCategory === "all"
                  ? "bg-[#EAE4F0] text-[#62527A]"
                  : "bg-[#FAF8FB] text-[#89818E] hover:bg-[#F0ECF5]"
                }`}
            >
              همه موضوعات
            </button>

            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full px-3.5 py-2 text-[11px] font-medium transition ${activeCategory === category.id
                    ? "bg-[#EAE4F0] text-[#62527A]"
                    : "bg-[#FAF8FB] text-[#89818E] hover:bg-[#F0ECF5]"
                  }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        {selectedCategory && (
          <div className="mb-6 flex items-center justify-between rounded-2xl bg-[#F0ECF5] px-5 py-4">
            <div>
              <p className="text-sm font-bold text-[#62527A]">
                {selectedCategory.title}
              </p>
              <p className="mt-1 text-xs text-[#81788A]">
                {selectedCategory.description}
              </p>
            </div>
            <button
              onClick={() => setActiveCategory("all")}
              className="rounded-full p-2 text-[#62527A] hover:bg-white"
              aria-label="نمایش همه موضوعات"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {filteredResources.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource) => {
              const Icon = resource.icon;

              return (
                <article
                  key={resource.id}
                  className="group flex flex-col rounded-3xl border border-[#EEE9F0] bg-white p-5 transition hover:-translate-y-1 hover:border-[#D8CDE3] hover:shadow-[0_12px_30px_rgba(72,57,91,0.07)]"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className="rounded-2xl p-3.5"
                      style={{
                        backgroundColor: resource.bg,
                        color: resource.color,
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-[#F5F2F7] px-3 py-1.5 text-[10px] font-semibold text-[#766B82]">
                      {resource.type}
                    </span>
                  </div>

                  <h3 className="mt-5 text-sm font-bold leading-7 transition group-hover:text-[#62527A]">
                    {resource.title}
                  </h3>

                  <p className="mt-2 flex-1 text-xs leading-7 text-[#89818E]">
                    {resource.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F0ECF2] pt-4">
                    <span className="flex items-center gap-1.5 text-[11px] text-[#9A929E]">
                      {resource.type === "ویدیو" ? (
                        <PlayCircle size={14} />
                      ) : (
                        <Clock3 size={14} />
                      )}
                      {resource.readTime}
                    </span>

                    <button
                      onClick={() => setSelectedResource(resource)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#62527A] transition hover:gap-2"
                    >
                      مطالعه بیشتر
                      <ArrowLeft size={15} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#DCD4E4] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
              <Search size={27} />
            </div>
            <h3 className="mt-5 text-base font-bold">
              مطلبی پیدا نشد
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-xs leading-7 text-[#89818E]">
              موضوع دیگری را جست‌وجو کنید یا فیلترهای انتخاب‌شده را تغییر دهید.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
                setActiveType("همه");
              }}
              className="mt-5 rounded-xl bg-[#62527A] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#514265]"
            >
              پاک کردن فیلترها
            </button>
          </div>
        )}
      </section>

      {/* Educational note */}
      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#62527A] px-6 py-9 text-white sm:px-10 sm:py-12">
          <div className="grid items-center gap-7 md:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs text-[#E9E2F0]">
                <Heart size={15} />
                همراه شما در مسیر مادری
              </div>
              <h2 className="text-2xl font-bold leading-relaxed sm:text-3xl">
                آگاهی امروز، مراقبت بهتر فردا
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-8 text-[#E4DDEA]">
                یادگیری درباره صحت مادر و کودک می‌تواند به تصمیم‌گیری آگاهانه
                کمک کند. مطالب این کتاب‌خانه برای آموزش و افزایش آگاهی تهیه
                شده‌اند و جایگزین معاینه و مشوره داکتر یا قابله نیستند.
              </p>
            </div>
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 text-white">
              <HeartPulse size={40} strokeWidth={1.4} />
            </div>
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="mb-7 text-center">
          <p className="mb-2 text-xs font-semibold text-[#9A89B0]">
            دسترسی سریع
          </p>
          <h2 className="text-xl font-bold sm:text-2xl">
            بخش‌های دیگر مادر
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/articles"
            className="flex items-center justify-between rounded-2xl border border-[#EEE9F0] bg-white p-5 transition hover:border-[#CFC3DC] hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#F0ECF5] p-3 text-[#62527A]">
                <FileText size={21} />
              </div>
              <div>
                <p className="text-sm font-bold">مقاله‌های آموزشی</p>
                <p className="mt-1 text-xs text-[#928A98]">
                  مطالعه مطالب صحی
                </p>
              </div>
            </div>
            <ArrowLeft size={18} className="text-[#8C8298]" />
          </Link>

          <Link
            href="/videos"
            className="flex items-center justify-between rounded-2xl border border-[#EEE9F0] bg-white p-5 transition hover:border-[#CFC3DC] hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#EDF3EF] p-3 text-[#728F7C]">
                <PlayCircle size={21} />
              </div>
              <div>
                <p className="text-sm font-bold">مرکز آموزش ویدیویی</p>
                <p className="mt-1 text-xs text-[#928A98]">
                  یادگیری با ویدیو
                </p>
              </div>
            </div>
            <ArrowLeft size={18} className="text-[#8C8298]" />
          </Link>

          <Link
            href="/calculator"
            className="flex items-center justify-between rounded-2xl border border-[#EEE9F0] bg-white p-5 transition hover:border-[#CFC3DC] hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#F8F1EA] p-3 text-[#A27C55]">
                <CalendarDays size={21} />
              </div>
              <div>
                <p className="text-sm font-bold">محاسبه‌گرهای صحت</p>
                <p className="mt-1 text-xs text-[#928A98]">
                  ابزارهای محاسبه و پیگیری
                </p>
              </div>
            </div>
            <ArrowLeft size={18} className="text-[#8C8298]" />
          </Link>
        </div>
      </section>

      {/* Resource detail modal */}
      {selectedResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#211B29]/55 p-4 backdrop-blur-sm"
          onClick={() => setSelectedResource(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resource-modal-title"
            className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-[#FBF9F6] p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div
                className="rounded-2xl p-4"
                style={{
                  backgroundColor: selectedResource.bg,
                  color: selectedResource.color,
                }}
              >
                {(() => {
                  const Icon = selectedResource.icon;
                  return <Icon size={27} />;
                })()}
              </div>
              <button
                onClick={() => setSelectedResource(null)}
                aria-label="بستن"
                className="rounded-full bg-white p-2.5 text-[#81788A] transition hover:bg-[#F0ECF5] hover:text-[#62527A]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <span className="rounded-full bg-[#F0ECF5] px-3 py-1.5 text-[11px] font-semibold text-[#62527A]">
                {selectedResource.type}
              </span>
              <span className="text-xs text-[#98909C]">
                {selectedResource.readTime}
              </span>
            </div>

            <h2
              id="resource-modal-title"
              className="mt-4 text-xl font-bold leading-9"
            >
              {selectedResource.title}
            </h2>

            <p className="mt-4 text-sm leading-8 text-[#77717D]">
              {selectedResource.description}
            </p>

            <div className="mt-6 rounded-2xl border border-[#EAE4EE] bg-white p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={20}
                  className="mt-1 shrink-0 text-[#728F7C]"
                />
                <p className="text-xs leading-7 text-[#81788A]">
                  این مطلب برای افزایش آگاهی صحی تهیه شده است. اگر نشانه
                  نگران‌کننده یا مشکل صحی دارید، برای بررسی به داکتر یا قابله
                  مراجعه کنید.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={selectedResource.href}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#62527A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#514265]"
              >
                رفتن به بخش آموزشی
                <ArrowLeft size={17} />
              </Link>
              <button
                onClick={() => setSelectedResource(null)}
                className="rounded-2xl border border-[#DED6E5] bg-white px-5 py-3.5 text-sm font-semibold text-[#62527A] transition hover:bg-[#F3EFF6]"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
