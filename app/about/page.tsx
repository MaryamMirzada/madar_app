
import Link from "next/link";
import {
    Heart,
    HeartHandshake,
    ShieldCheck,
    BookOpen,
    Baby,
    Users,
    Target,
    Eye,
    Sparkles,
    ArrowLeft,
    HandHeart,
    GraduationCap,
    Stethoscope,
} from "lucide-react";

const values = [
    {
        icon: Heart,
        title: "مراقبت و مهربانی",
        description:
            "باور داریم هر مادر شایسته مراقبت، توجه و دسترسی به اطلاعات درست در تمام مراحل مادری است.",
        color: "#AFA0C8",
    },
    {
        icon: ShieldCheck,
        title: "آگاهی و اعتماد",
        description:
            "تلاش می‌کنیم اطلاعات صحی قابل اعتماد و قابل فهم را در دسترس مادران و خانواده‌ها قرار دهیم.",
        color: "#9EB7A5",
    },
    {
        icon: Users,
        title: "دسترسی برای همه",
        description:
            "می‌خواهیم زنان و خانواده‌ها، بدون در نظر گرفتن محل زندگی و شرایط‌شان، به آموزش و آگاهی صحی دسترسی داشته باشند.",
        color: "#AFA0C8",
    },
    {
        icon: HandHeart,
        title: "حمایت و همراهی",
        description:
            "در مسیر بارداری، زایمان و مراقبت از کودک، آگاهی و حمایت را در کنار مادران قرار می‌دهیم.",
        color: "#9EB7A5",
    },
];

const services = [
    {
        icon: BookOpen,
        title: "مقالات صحی",
        description: "مطالب آموزشی درباره بارداری، تغذیه، زایمان و سلامت مادر و کودک.",
        href: "/articles",
    },
    {
        icon: Baby,
        title: "تقویم بارداری",
        description: "آشنایی با هفته‌های بارداری و تغییرات مادر و رشد جنین.",
        href: "/dashboard",
    },
    {
        icon: GraduationCap,
        title: "آموزش صحت",
        description: "ویدیوها و محتوای آموزشی برای افزایش آگاهی مادران.",
        href: "/education",
    },
    {
        icon: Stethoscope,
        title: "خدمات صحی",
        description: "ابزارها و امکانات کاربردی برای آگاهی و مراقبت بهتر.",
        href: "/services",
    },
];

export default function AboutPage() {
    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] text-[#302B36]"
        >
            {/* HERO SECTION */}
            <section className="relative overflow-hidden px-5 pb-20 pt-20 md:pb-28 md:pt-28">
                <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#AFA0C8]/15 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div className="text-center lg:text-right">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white/70 px-5 py-2 text-sm font-medium text-[#62527A]">
                            <Heart size={16} />
                            درباره پلتفرم مادر
                        </div>

                        <h1 className="mb-7 text-4xl font-extrabold leading-[1.7] tracking-tight md:text-5xl lg:text-6xl">
                            همراه مادران،
                            <br />
                            <span className="text-[#62527A]">
                                در زیباترین مسیر زندگی
                            </span>
                        </h1>

                        <p className="mx-auto max-w-xl text-base leading-9 text-[#302B36]/70 md:text-lg lg:mx-0">
                            مادر یک پلتفرم آموزشی و آگاهی‌دهی در زمینه سلامت مادر و کودک
                            است که با هدف دسترسی آسان‌تر زنان به اطلاعات صحی، آموزش‌های
                            کاربردی و ابزارهای مفید طراحی شده است.
                            ما باور داریم هر مادر شایسته آگاهی، مراقبت و حمایت است.
                        </p>

                        <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
                            <Link
                                href="/services"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#504263]"
                            >
                                آشنایی با خدمات ما
                                <ArrowLeft size={17} />
                            </Link>

                            <Link
                                href="/articles"
                                className="inline-flex items-center gap-2 rounded-xl border border-[#62527A]/30 bg-white px-7 py-3.5 text-sm font-semibold text-[#62527A] transition hover:bg-[#62527A]/5"
                            >
                                مطالعه مقالات
                            </Link>
                        </div>
                    </div>

                    {/* HERO VISUAL */}
                    <div className="relative mx-auto w-full max-w-[500px]">
                        <div className="absolute inset-5 rounded-[45%] bg-[#AFA0C8]/20 blur-2xl" />

                        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[48%_52%_45%_55%] border border-white bg-[#EAE4F0] shadow-xl">
                            <div className="absolute inset-5 rounded-[48%_52%_45%_55%] border border-white/80" />

                            <div className="relative flex flex-col items-center text-center">
                                <div className="mb-5 flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-lg md:h-40 md:w-40">
                                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#62527A] text-white md:h-32 md:w-32">
                                        <Heart size={65} strokeWidth={1.2} />
                                    </div>
                                </div>

                                <h2 className="text-4xl font-extrabold text-[#62527A]">
                                    مادر
                                </h2>
                                <p className="mt-3 text-sm text-[#302B36]/65 md:text-base">
                                    آگاهی، مراقبت و همراهی
                                </p>
                            </div>

                            <div className="absolute right-8 top-12 rounded-2xl bg-white p-3 shadow-lg">
                                <Baby size={28} className="text-[#62527A]" />
                            </div>

                            <div className="absolute bottom-14 left-8 rounded-2xl bg-white p-3 shadow-lg">
                                <HeartHandshake size={28} className="text-[#9EB7A5]" />
                            </div>

                            <div className="absolute bottom-10 right-16 h-4 w-4 rounded-full bg-[#9EB7A5]" />
                            <div className="absolute left-20 top-20 h-3 w-3 rounded-full bg-[#AFA0C8]" />
                        </div>

                        <div className="absolute -bottom-5 right-1/2 -translate-x-1/2 rounded-2xl border border-white bg-white px-6 py-3 shadow-lg">
                            <p className="whitespace-nowrap text-sm font-semibold text-[#62527A]">
                                برای سلامت مادر و کودک
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="px-5 py-20">
                <div className="mx-auto max-w-5xl text-center">
                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAE4F0] text-[#62527A]">
                        <Sparkles size={28} />
                    </div>

                    <p className="mb-4 text-sm font-bold text-[#62527A]">
                        داستان مادر
                    </p>

                    <h2 className="mb-7 text-3xl font-extrabold md:text-4xl">
                        مادر چگونه شکل گرفت؟
                    </h2>

                    <p className="mx-auto max-w-4xl text-base leading-10 text-[#302B36]/75 md:text-lg">
                        دوران بارداری و مادری، یکی از مهم‌ترین و حساس‌ترین مراحل زندگی
                        هر زن است. در این دوران، دسترسی به اطلاعات درست، آموزش‌های
                        ساده و آگاهی از مراقبت‌های صحی اهمیت زیادی دارد.
                        <br />
                        <br />
                        مادر با این باور شکل گرفته است که آگاهی می‌تواند به مادران
                        کمک کند تصمیم‌های آگاهانه‌تری برای سلامت خود و فرزندان‌شان
                        بگیرند. ما می‌خواهیم اطلاعات و ابزارهای مورد نیاز مادران را
                        در یک فضای ساده، قابل دسترس و دوستانه گردهم بیاوریم.
                    </p>
                </div>
            </section>

            {/* MISSION & VISION */}
            <section className="bg-white px-5 py-20">
                <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-2">
                    <div className="rounded-3xl bg-[#62527A] p-8 text-white md:p-11">
                        <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                            <Target size={30} />
                        </div>

                        <h2 className="mb-5 text-2xl font-bold">
                            مأموریت ما
                        </h2>

                        <p className="text-base leading-9 text-white/85">
                            مأموریت ما فراهم‌کردن دسترسی آسان به آموزش‌ها، اطلاعات
                            و ابزارهای کاربردی در زمینه سلامت مادر و کودک است.
                            تلاش می‌کنیم با ارائه محتوای قابل فهم و مفید، آگاهی
                            زنان را در دوران بارداری، پس از زایمان و مراقبت از
                            فرزندان‌شان افزایش دهیم.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-[#E9EEE9] p-8 text-[#302B36] md:p-11">
                        <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9EB7A5]/30 text-[#526F5B]">
                            <Eye size={30} />
                        </div>

                        <h2 className="mb-5 text-2xl font-bold">
                            چشم‌انداز ما
                        </h2>

                        <p className="text-base leading-9 text-[#302B36]/75">
                            چشم‌انداز ما ایجاد فضایی قابل اعتماد و در دسترس است
                            که هر مادر بتواند در آن دانش مورد نیاز خود را پیدا کند،
                            با مراحل رشد فرزندش آشنا شود و برای مراقبت بهتر از
                            سلامت خود و کودک تصمیم‌های آگاهانه بگیرد.
                        </p>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section className="px-5 py-20 md:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-14 text-center">
                        <p className="mb-4 text-sm font-bold text-[#62527A]">
                            باورهای ما
                        </p>
                        <h2 className="text-3xl font-extrabold md:text-4xl">
                            ارزش‌هایی که به آن‌ها باور داریم
                        </h2>
                        <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#302B36]/65">
                            تمام فعالیت‌های مادر بر پایه احترام به زنان،
                            آگاهی صحی و اهمیت مراقبت از مادر و کودک شکل گرفته است.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={index}
                                    className="rounded-3xl border border-[#62527A]/10 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                                >
                                    <div
                                        className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl"
                                        style={{
                                            backgroundColor: `${item.color}30`,
                                            color: "#62527A",
                                        }}
                                    >
                                        <Icon size={28} />
                                    </div>

                                    <h3 className="mb-4 text-lg font-bold">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm leading-8 text-[#302B36]/65">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* WHAT WE OFFER */}
            <section className="bg-white px-5 py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-14 text-center">
                        <p className="mb-4 text-sm font-bold text-[#62527A]">
                            امکانات مادر
                        </p>
                        <h2 className="text-3xl font-extrabold md:text-4xl">
                            در مادر چه چیزی پیدا می‌کنید؟
                        </h2>
                        <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#302B36]/65">
                            مجموعه‌ای از امکانات آموزشی و کاربردی برای همراهی
                            مادران در مسیر سلامت و مراقبت از کودک.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {services.map((service, index) => {
                            const Icon = service.icon;

                            return (
                                <Link
                                    key={index}
                                    href={service.href}
                                    className="group rounded-3xl border border-[#62527A]/10 bg-[#FBF9F6] p-7 transition hover:-translate-y-1 hover:border-[#AFA0C8] hover:shadow-lg"
                                >
                                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAE4F0] text-[#62527A] transition group-hover:bg-[#62527A] group-hover:text-white">
                                        <Icon size={28} />
                                    </div>

                                    <h3 className="mb-3 text-lg font-bold">
                                        {service.title}
                                    </h3>

                                    <p className="mb-5 text-sm leading-8 text-[#302B36]/65">
                                        {service.description}
                                    </p>

                                    <span className="inline-flex items-center gap-2 text-sm font-bold text-[#62527A]">
                                        بیشتر بدانید
                                        <ArrowLeft
                                            size={16}
                                            className="transition group-hover:-translate-x-1"
                                        />
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* HEALTH DISCLAIMER */}
            <section className="px-5 py-16">
                <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 rounded-3xl border border-[#9EB7A5]/40 bg-[#E9EEE9] p-7 md:flex-row md:items-center md:p-9">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#526F5B]">
                        <ShieldCheck size={30} />
                    </div>

                    <div>
                        <h3 className="mb-3 text-lg font-bold">
                            آگاهی صحی، همراه با مراقبت تخصصی
                        </h3>
                        <p className="text-sm leading-8 text-[#302B36]/70">
                            محتوای مادر با هدف آموزش و افزایش آگاهی تهیه می‌شود
                            و جایگزین تشخیص، مشوره یا درمان توسط داکتر و متخصصان
                            صحی نیست. در صورت داشتن نگرانی یا علائم هشداردهنده،
                            با متخصص صحی یا مرکز درمانی مراجعه کنید.
                        </p>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="px-5 pb-24">
                <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[35px] bg-[#62527A] px-7 py-16 text-center text-white md:px-16 md:py-20">
                    <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
                    <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

                    <div className="relative">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/15">
                            <HeartHandshake size={34} />
                        </div>

                        <h2 className="mb-6 text-3xl font-extrabold md:text-4xl">
                            این مسیر را با هم آغاز کنیم
                        </h2>

                        <p className="mx-auto mb-9 max-w-2xl leading-9 text-white/80">
                            آگاهی، نخستین گام برای مراقبت بهتر است.
                            به مادر بپیوندید و از امکانات آموزشی و کاربردی
                            ما برای آشنایی بیشتر با سلامت مادر و کودک استفاده کنید.
                        </p>

                        <Link
                            href="/signup"
                            className="inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-[#62527A] transition hover:bg-[#FBF9F6]"
                        >
                            ایجاد حساب کاربری
                            <ArrowLeft size={18} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
