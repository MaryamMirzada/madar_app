
import Link from "next/link";
import {
    HeartPulse,
    ArrowLeft,
    CalendarDays,
    ClipboardCheck,
    Apple,
    Activity,
    Brain,
    Stethoscope,
    ShieldCheck,
    Baby,
    CheckCircle2,
    Info,
    AlertCircle,
    Droplets,
    Moon,
    Heart,
    BookOpen,
} from "lucide-react";

const preparationSteps = [
    {
        number: "01",
        icon: Stethoscope,
        title: "بررسی وضعیت صحی",
        description:
            "پیش از اقدام به بارداری با داکتر یا متخصص صحی مشوره کنید. درباره سابقه بیماری‌ها، داروهای مصرفی، واکسین‌ها و وضعیت عمومی سلامت خود صحبت کنید.",
    },
    {
        number: "02",
        icon: Apple,
        title: "تغذیه سالم و متعادل",
        description:
            "از میوه‌ها، سبزیجات، حبوبات، پروتئین، لبنیات و مواد غذایی متنوع استفاده کنید. تغذیه مناسب به تأمین مواد مغذی مورد نیاز بدن کمک می‌کند.",
    },
    {
        number: "03",
        icon: Activity,
        title: "فعالیت بدنی منظم",
        description:
            "پیاده‌روی و فعالیت بدنی متناسب با وضعیت جسمی می‌تواند به حفظ وزن سالم، بهبود خواب و آمادگی عمومی بدن کمک کند.",
    },
    {
        number: "04",
        icon: Brain,
        title: "مراقبت از سلامت روان",
        description:
            "آرامش روانی، خواب کافی و حمایت خانواده اهمیت دارد. اگر اضطراب یا فشار روانی دارید، درباره آن با فرد مورد اعتماد یا متخصص صحبت کنید.",
    },
];

const healthChecks = [
    "بررسی فشار خون و وضعیت عمومی سلامت",
    "صحبت درباره بیماری‌های قبلی و سابقه خانوادگی",
    "بررسی داروها و مکمل‌هایی که استفاده می‌کنید",
    "بررسی واکسیناسیون و نیاز به واکسین‌های تکمیلی",
    "مشوره درباره وزن، تغذیه و سبک زندگی",
    "بررسی مشکلات احتمالی قاعدگی و سابقه بارداری",
];

const nutritionItems = [
    {
        icon: Apple,
        title: "میوه و سبزیجات",
        description: "برای دریافت ویتامین‌ها، مواد معدنی و فیبر.",
    },
    {
        icon: Droplets,
        title: "آب کافی",
        description: "برای حفظ آب بدن و عملکرد طبیعی آن.",
    },
    {
        icon: Heart,
        title: "پروتئین سالم",
        description: "مانند تخم‌مرغ، ماهی، گوشت، لوبیا و عدس.",
    },
    {
        icon: ShieldCheck,
        title: "مواد غذایی آهن‌دار",
        description: "مانند گوشت، حبوبات و سبزیجات برگ‌سبز.",
    },
];

export default function PregnancyPreparation() {
    return (
        <main className="min-h-screen bg-[#FBF9F6] text-[#302B36]">

            {/* HERO */}
            <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-8 sm:pb-24">
                <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#AFA0C8]/15 blur-3xl" />

                <div className="relative mx-auto max-w-7xl">

                    <div className="mb-12 flex items-center gap-2 text-xs text-[#817A87]">
                        <Link href="/" className="hover:text-[#62527A]">
                            خانه
                        </Link>
                        <span>/</span>
                        <Link href="/articles" className="hover:text-[#62527A]">
                            کتابخانه صحی
                        </Link>
                        <span>/</span>
                        <span className="font-semibold text-[#62527A]">
                            آمادگی برای بارداری
                        </span>
                    </div>

                    <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

                        <div className="max-w-2xl">
                            <div className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#62527A]">
                                <span className="h-2 w-2 rounded-full bg-[#9EB7A5]" />
                                راهنمای سلامت پیش از بارداری
                            </div>

                            <h1 className="text-4xl font-bold leading-[1.7] tracking-tight sm:text-5xl lg:text-[58px]">
                                برای مادر شدن،
                                <span className="block text-[#62527A]">
                                    آگاهانه آماده شو
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-sm leading-9 text-[#716B78] sm:text-base">
                                آمادگی برای بارداری از مراقبت‌های پیش از بارداری آغاز
                                می‌شود. شناخت وضعیت سلامت، تغذیه مناسب و مشوره با
                                متخصص صحی می‌تواند به شما کمک کند تا با آگاهی بیشتری
                                برای این مرحله مهم زندگی برنامه‌ریزی کنید.
                            </p>

                            <a
                                href="#preparation"
                                className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#62527A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#514264]"
                            >
                                شروع مطالعه
                                <ArrowLeft size={17} />
                            </a>
                        </div>

                        <div className="mx-auto flex w-full max-w-sm items-center justify-center">
                            <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-[#AFA0C8]/30 bg-[#AFA0C8]/10 sm:h-80 sm:w-80">
                                <div className="absolute inset-5 rounded-full border border-[#9EB7A5]/50" />
                                <div className="absolute inset-12 rounded-full border border-dashed border-[#62527A]/30" />

                                <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white shadow-lg shadow-[#62527A]/10">
                                    <Baby size={42} className="text-[#62527A]" />
                                    <span className="mt-3 text-sm font-bold">
                                        آغاز یک زندگی
                                    </span>
                                </div>

                                <div className="absolute right-7 top-12 h-4 w-4 rounded-full bg-[#9EB7A5] ring-4 ring-white" />
                                <div className="absolute bottom-12 left-8 h-4 w-4 rounded-full bg-[#AFA0C8] ring-4 ring-white" />
                                <div className="absolute bottom-5 right-20 h-3 w-3 rounded-full bg-[#62527A]" />
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section id="preparation" className="px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-5xl rounded-[2rem] border border-[#AFA0C8]/20 bg-white p-6 shadow-sm sm:p-10">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                            <BookOpen size={23} />
                        </div>
                        <h2 className="text-2xl font-bold">
                            آمادگی پیش از بارداری چیست؟
                        </h2>
                    </div>

                    <p className="text-sm leading-9 text-[#716B78] sm:text-base">
                        آمادگی پیش از بارداری به مجموعه اقداماتی گفته می‌شود که
                        یک زن و همسرش پیش از اقدام به بارداری انجام می‌دهند تا
                        وضعیت سلامت خود را بهتر بشناسند و عوامل قابل اصلاح را
                        مدیریت کنند. این آمادگی تنها برای افرادی که نخستین بار
                        باردار می‌شوند نیست؛ بلکه پس از هر بارداری نیز اهمیت دارد.
                    </p>

                    <p className="mt-4 text-sm leading-9 text-[#716B78] sm:text-base">
                        بهتر است این مراقبت‌ها چند ماه پیش از اقدام به بارداری
                        آغاز شوند تا فرصت کافی برای بررسی وضعیت صحی، اصلاح عادت‌ها
                        و دریافت مشوره‌های لازم وجود داشته باشد.
                    </p>
                </div>
            </section>

            {/* PREPARATION STEPS */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 max-w-2xl">
                        <span className="text-sm font-semibold text-[#62527A]">
                            قدم‌های نخست
                        </span>
                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            چگونه برای بارداری آماده شویم؟
                        </h2>
                        <p className="mt-4 text-sm leading-8 text-[#817A87]">
                            چند تغییر ساده و آگاهانه می‌تواند به بهبود سلامت
                            پیش از بارداری کمک کند.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        {preparationSteps.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.number}
                                    className="rounded-2xl border border-[#AFA0C8]/20 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="mb-5 flex items-center justify-between">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                                            <Icon size={23} />
                                        </div>
                                        <span className="text-sm font-bold text-[#AFA0C8]">
                                            {item.number}
                                        </span>
                                    </div>

                                    <h3 className="mb-3 text-lg font-bold">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm leading-8 text-[#817A87]">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* MEDICAL CHECKUP */}
            <section className="px-4 py-12 sm:px-8">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">

                    <div>
                        <span className="text-sm font-semibold text-[#62527A]">
                            مراقبت‌های صحی
                        </span>

                        <h2 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl">
                            پیش از بارداری چه بررسی‌هایی لازم است؟
                        </h2>

                        <p className="mt-5 text-sm leading-9 text-[#817A87]">
                            مراجعه به داکتر پیش از بارداری فرصت خوبی برای بررسی
                            سلامت عمومی و دریافت مشوره‌های متناسب با شرایط شما است.
                            نوع بررسی‌ها به سابقه صحی و نیازهای هر فرد بستگی دارد.
                        </p>

                        <div className="mt-6 rounded-2xl bg-[#62527A]/5 p-5">
                            <div className="flex items-center gap-3 text-[#62527A]">
                                <CalendarDays size={21} />
                                <span className="font-bold">
                                    زمان مناسب مراجعه
                                </span>
                            </div>
                            <p className="mt-3 text-sm leading-8 text-[#716B78]">
                                بهتر است پیش از اقدام به بارداری، حتی اگر بیماری
                                خاصی ندارید، برای مشوره پیش از بارداری به متخصص
                                صحی مراجعه کنید.
                            </p>
                        </div>
                    </div>

                    <div className="rounded-[2rem] border border-[#AFA0C8]/20 bg-white p-6 sm:p-8">
                        <div className="mb-6 flex items-center gap-3">
                            <ClipboardCheck className="text-[#62527A]" size={25} />
                            <h3 className="text-lg font-bold">
                                مواردی که با داکتر بررسی کنید
                            </h3>
                        </div>

                        <ul className="space-y-5">
                            {healthChecks.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={20}
                                        className="mt-1 shrink-0 text-[#9EB7A5]"
                                    />
                                    <span className="text-sm leading-7 text-[#716B78]">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </section>

            {/* NUTRITION */}
            <section className="px-4 py-16 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto mb-10 max-w-2xl text-center">
                        <span className="text-sm font-semibold text-[#62527A]">
                            تغذیه و سبک زندگی
                        </span>
                        <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                            تغذیه سالم پیش از بارداری
                        </h2>
                        <p className="mt-4 text-sm leading-8 text-[#817A87]">
                            بدن برای حفظ سلامت به مواد مغذی متنوع نیاز دارد.
                            یک برنامه غذایی متعادل را در زندگی روزمره خود در نظر بگیرید.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {nutritionItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-[#AFA0C8]/20 bg-white p-6 text-center"
                                >
                                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#9EB7A5]/20 text-[#62527A]">
                                        <Icon size={23} />
                                    </div>
                                    <h3 className="mt-4 font-bold">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-[#817A87]">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-7 rounded-2xl border border-[#AFA0C8]/20 bg-white p-6 sm:p-8">
                        <div className="flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#AFA0C8]/15 text-[#62527A]">
                                <Info size={22} />
                            </div>

                            <div>
                                <h3 className="font-bold">
                                    اهمیت فولیک اسید
                                </h3>
                                <p className="mt-3 text-sm leading-8 text-[#817A87]">
                                    مصرف روزانه ۴۰۰ میکروگرام فولیک اسید از دست‌کم یک ماه
                                    پیش از بارداری و در اوایل بارداری برای بیشتر افرادی
                                    که قصد بارداری دارند توصیه می‌شود. در بعضی شرایط،
                                    داکتر ممکن است مقدار متفاوتی تجویز کند؛ بنابراین
                                    درباره مقدار مناسب با متخصص صحی مشوره کنید.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* LIFESTYLE */}
            <section className="px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#62527A] p-7 text-white sm:p-10">

                    <h2 className="text-2xl font-bold">
                        عادت‌های سالمی که بهتر است از امروز آغاز کنید
                    </h2>

                    <div className="mt-8 grid gap-6 sm:grid-cols-2">

                        <div className="flex items-start gap-4">
                            <div className="rounded-xl bg-white/15 p-3">
                                <Moon size={22} />
                            </div>
                            <div>
                                <h3 className="font-bold">خواب کافی</h3>
                                <p className="mt-2 text-sm leading-7 text-white/75">
                                    برای خواب منظم و استراحت کافی در برنامه روزانه خود وقت بگذارید.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="rounded-xl bg-white/15 p-3">
                                <Activity size={22} />
                            </div>
                            <div>
                                <h3 className="font-bold">تحرک روزانه</h3>
                                <p className="mt-2 text-sm leading-7 text-white/75">
                                    فعالیت بدنی مناسب و منظم را در برنامه زندگی خود قرار دهید.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="rounded-xl bg-white/15 p-3">
                                <Heart size={22} />
                            </div>
                            <div>
                                <h3 className="font-bold">حمایت عاطفی</h3>
                                <p className="mt-2 text-sm leading-7 text-white/75">
                                    درباره نگرانی‌ها و برنامه‌های خود با همسر و افراد مورد اعتماد صحبت کنید.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="rounded-xl bg-white/15 p-3">
                                <ShieldCheck size={22} />
                            </div>
                            <div>
                                <h3 className="font-bold">پرهیز از مواد زیان‌آور</h3>
                                <p className="mt-2 text-sm leading-7 text-white/75">
                                    از دخانیات، الکل و مواد مخدر دوری کنید و در صورت مصرف،
                                    برای ترک آن مشوره صحی دریافت کنید.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* IMPORTANT WARNING */}
            <section className="px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-5xl rounded-2xl border border-amber-200 bg-amber-50/70 p-6 sm:p-8">
                    <div className="flex items-center gap-3">
                        <AlertCircle className="shrink-0 text-amber-600" size={25} />
                        <h2 className="text-lg font-bold text-[#302B36]">
                            چه کسانی به مشوره ویژه نیاز دارند؟
                        </h2>
                    </div>

                    <p className="mt-4 text-sm leading-8 text-[#716B78]">
                        اگر بیماری مزمن مانند دیابت، فشار خون، بیماری تیروئید،
                        صرع یا مشکلات قلبی دارید، سابقه سقط مکرر یا مشکلات باروری
                        داشته‌اید، یا داروی منظم مصرف می‌کنید، پیش از اقدام به
                        بارداری حتماً با متخصص صحی مشوره کنید. داروهای تجویزشده
                        را بدون مشوره داکتر قطع نکنید.
                    </p>
                </div>
            </section>

            {/* FINAL EDUCATIONAL SECTION */}
            <section className="px-4 pb-20 pt-8 sm:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#AFA0C8]/25 bg-white px-6 py-12 sm:px-12 sm:py-16">

                    <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#AFA0C8]/15 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

                    <div className="relative mx-auto max-w-3xl text-center">

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#AFA0C8]/15 text-[#62527A]">
                            <HeartPulse size={27} />
                        </div>

                        <h2 className="mt-6 text-2xl font-bold leading-relaxed sm:text-3xl">
                            یک آغاز سالم با آگاهی شروع می‌شود
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-[#77717D] sm:text-base">
                            هر فرد شرایط صحی متفاوتی دارد. برای آمادگی بهتر،
                            وضعیت بدن خود را بشناسید، از توصیه‌های معتبر صحی پیروی
                            کنید و پیش از بارداری از راهنمایی متخصص کمک بگیرید.
                        </p>

                        <div className="mx-auto mt-8 h-px max-w-24 bg-[#AFA0C8]/50" />

                        <p className="mt-5 text-xs font-medium text-[#938B99]">
                            مادر؛ همراه آگاهی و سلامت خانواده
                        </p>

                    </div>
                </div>
            </section>

        </main>
    );
}
