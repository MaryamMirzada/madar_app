
import Link from "next/link";
import {
    ArrowLeft,
    Activity,
    Baby,
    BellRing,
    BookOpen,
    BrainCircuit,
    CalendarCheck,
    CheckCircle2,
    Clock3,
    Heart,
    HeartPulse,
    PlayCircle,
    ShieldCheck,
    Sparkles,
    Syringe,
    Video,
    Info,
} from "lucide-react";

const services = [
    {
        number: "01",
        title: "مراقبت دوران بارداری",
        description:
            "با تغییرات بدن، رشد جنین و مراقبت‌های ضروری در هر مرحله از بارداری آشنا شوید.",
        icon: HeartPulse,
        color: "bg-[#F1ECF6] text-[#62527A]",
        tag: "از هفته اول تا زایمان",
        href: "/calculator",
        linkText: "محاسبه و آگاهی",
    },
    {
        number: "02",
        title: "راهنمای واکسیناسیون",
        description:
            "درباره اهمیت واکسین‌ها، زمان‌های مهم واکسیناسیون مادر و کودک و نکات ضروری بیاموزید.",
        icon: Syringe,
        color: "bg-[#EAF1EB] text-[#668773]",
        tag: "سلامت مادر و کودک",
        href: "/ai-assistant?message=می‌خواهم درباره واکسیناسیون مادر و کودک معلومات آموزشی دریافت کنم.",
        linkText: "دریافت معلومات",
    },
    {
        number: "03",
        title: "دستیار هوش مصنوعی",
        description:
            "پرسش‌های خود را درباره بارداری، تغذیه، مراقبت از نوزاد و سلامت مادر مطرح کنید.",
        icon: BrainCircuit,
        color: "bg-[#F0ECF5] text-[#62527A]",
        tag: "همراه هوشمند شما",
        href: "/ai-assistant",
        linkText: "گفت‌وگو با دستیار",
    },
    {
        number: "04",
        title: "آموزش ویدیویی",
        description:
            "با محتوای ویدیویی ساده و کاربردی، موضوعات مهم سلامت مادر و کودک را بهتر یاد بگیرید.",
        icon: Video,
        color: "bg-[#F7EFE9] text-[#A4775F]",
        tag: "یادگیری آسان",
        href: "#video-learning",
        linkText: "مشاهده بخش ویدیوها",
    },
    {
        number: "05",
        title: "کتابخانه مقالات صحی",
        description:
            "به مجموعه‌ای از مطالب آموزشی درباره بارداری، زایمان، شیردهی و مراقبت از کودک دسترسی داشته باشید.",
        icon: BookOpen,
        color: "bg-[#EEF1E8] text-[#72866C]",
        tag: "مطالعه در هر زمان",
        href: "/articles",
        linkText: "مطالعه مقالات",
    },
    {
        number: "06",
        title: "یادآورها و زمان‌بندی مراقبت",
        description:
            "زمان معاینات، مراقبت‌های دوران بارداری و کارهای مهم مربوط به مادر و کودک را دنبال کنید.",
        icon: BellRing,
        color: "bg-[#F5EDF1] text-[#A16F87]",
        tag: "مراقبت به‌موقع",
        href: "#reminders",
        linkText: "آشنایی با یادآورها",
    },
];

const pregnancyStages = [
    {
        stage: "سه‌ماهه اول",
        weeks: "هفته ۱ تا ۱۲",
        description: "آشنایی با تغییرات ابتدایی بدن و مراقبت‌های مهم آغاز بارداری.",
        icon: Heart,
    },
    {
        stage: "سه‌ماهه دوم",
        weeks: "هفته ۱۳ تا ۲۷",
        description: "توجه به رشد جنین، تغذیه مناسب و مراقبت‌های دوره‌ای.",
        icon: Activity,
    },
    {
        stage: "سه‌ماهه سوم",
        weeks: "هفته ۲۸ تا زایمان",
        description: "آمادگی برای زایمان، شناخت علایم خطر و مراقبت‌های پایانی.",
        icon: Baby,
    },
];

export default function ServicesContent() {
    return (
        <main className="overflow-hidden bg-[#FBF9F6]">

            {/* Services introduction */}
            <section className="px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
                        <div className="max-w-2xl">
                            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F0ECF5] px-4 py-2 text-xs font-bold text-[#62527A]">
                                <Sparkles size={15} />
                                امکانات و خدمات مادر
                            </span>

                            <h2 className="text-2xl font-black leading-[1.7] text-[#302B36] sm:text-3xl lg:text-4xl">
                                هر آنچه برای مراقبت آگاهانه نیاز دارید
                            </h2>

                            <p className="mt-3 max-w-xl text-sm leading-8 text-[#77717B] sm:text-base">
                                مجموعه‌ای از ابزارها و منابع آموزشی برای همراهی شما
                                در مسیر بارداری، زایمان، شیردهی و مراقبت از کودک.
                            </p>
                        </div>

                        <div className="hidden items-center gap-2 text-sm font-medium text-[#8A8490] md:flex">
                            <ShieldCheck size={18} className="text-[#9EB7A5]" />
                            آگاهی بیشتر، مراقبت بهتر
                        </div>
                    </div>

                    {/* Service cards */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((service) => {
                            const Icon = service.icon;

                            return (
                                <article
                                    key={service.number}
                                    className="group relative flex min-h-[275px] flex-col overflow-hidden rounded-[24px] border border-[#EDE8E2] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D8CDE3] hover:shadow-[0_16px_40px_rgba(48,43,54,0.07)] sm:p-7"
                                >
                                    <div className="mb-6 flex items-start justify-between">
                                        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${service.color}`}>
                                            <Icon size={26} strokeWidth={1.7} />
                                        </div>

                                        <span className="text-sm font-bold tracking-wider text-[#D5CED8]">
                                            {service.number}
                                        </span>
                                    </div>

                                    <span className="mb-2 text-[11px] font-bold text-[#9B91A2]">
                                        {service.tag}
                                    </span>

                                    <h3 className="text-lg font-extrabold text-[#302B36]">
                                        {service.title}
                                    </h3>

                                    <p className="mt-3 flex-1 text-sm leading-8 text-[#827C86]">
                                        {service.description}
                                    </p>

                                    <Link
                                        href={service.href}
                                        className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#62527A] transition-colors hover:text-[#423451]"
                                    >
                                        {service.linkText}
                                        <ArrowLeft
                                            size={17}
                                            className="transition-transform group-hover:-translate-x-1"
                                        />
                                    </Link>

                                    <div className="pointer-events-none absolute -bottom-12 -left-10 h-28 w-28 rounded-full bg-[#F7F3F8] opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Pregnancy journey */}
            <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">

                    <div>
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F0ECF5] px-4 py-2 text-xs font-bold text-[#62527A]">
                            <HeartPulse size={15} />
                            همراهی در دوران بارداری
                        </span>

                        <h2 className="text-2xl font-black leading-[1.8] text-[#302B36] sm:text-3xl">
                            در هر مرحله از بارداری، آگاهانه‌تر قدم بردارید
                        </h2>

                        <p className="mt-4 text-sm leading-8 text-[#827C86] sm:text-base">
                            دوران بارداری با تغییرات و نیازهای متفاوت همراه است.
                            مادر به کمک معلومات درست می‌تواند هر مرحله را بهتر
                            بشناسد و برای مراقبت از خود و کودک آماده‌تر شود.
                        </p>

                        <Link
                            href="/calculator"
                            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#62527A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#514265]"
                        >
                            استفاده از محاسبه‌گر بارداری
                            <ArrowLeft size={17} />
                        </Link>
                    </div>

                    <div className="relative">
                        <div className="absolute right-7 top-8 h-[80%] w-px border-r border-dashed border-[#D7CCDF] sm:right-8" />

                        <div className="space-y-5">
                            {pregnancyStages.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.stage}
                                        className="relative flex gap-4 rounded-2xl border border-[#EEE9F0] bg-[#FBF9F6] p-5 sm:gap-5 sm:p-6"
                                    >
                                        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#62527A] text-white shadow-sm">
                                            <Icon size={22} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <h3 className="font-extrabold text-[#302B36]">
                                                    {item.stage}
                                                </h3>
                                                <span className="rounded-full bg-[#F0ECF5] px-3 py-1 text-[11px] font-bold text-[#62527A]">
                                                    {item.weeks}
                                                </span>
                                            </div>

                                            <p className="mt-2 text-sm leading-7 text-[#827C86]">
                                                {item.description}
                                            </p>
                                        </div>

                                        <span className="absolute -left-2 top-3 text-xs font-bold text-[#D4CCD9]">
                                            0{index + 1}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Vaccination */}
            <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="overflow-hidden rounded-[28px] bg-[#EAF0E9]">
                        <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:p-14">

                            <div>
                                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#718A76]">
                                    <Syringe size={27} />
                                </div>

                                <span className="text-xs font-bold text-[#718A76]">
                                    راهنمای سلامت و پیشگیری
                                </span>

                                <h2 className="mt-3 text-2xl font-black leading-[1.7] text-[#302B36] sm:text-3xl">
                                    واکسیناسیون؛ گامی مهم برای محافظت از مادر و کودک
                                </h2>

                                <p className="mt-4 max-w-xl text-sm leading-8 text-[#6F786F]">
                                    با اهمیت واکسیناسیون در دوران بارداری و کودکی،
                                    معلومات عمومی درباره واکسین‌ها و ضرورت پیروی
                                    از برنامه‌های رسمی واکسیناسیون آشنا شوید.
                                </p>

                                <Link
                                    href="/ai-assistant?message=لطفاً درباره اهمیت واکسیناسیون مادر و کودک معلومات آموزشی بده."
                                    className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#718A76] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#5E7563]"
                                >
                                    پرسش درباره واکسیناسیون
                                    <ArrowLeft size={17} />
                                </Link>
                            </div>

                            <div className="relative flex min-h-[240px] items-center justify-center">
                                <div className="absolute h-64 w-64 rounded-full border border-[#C9D8C9]" />
                                <div className="absolute h-48 w-48 rounded-full border border-[#C9D8C9]" />

                                <div className="relative flex h-40 w-40 items-center justify-center rounded-[36px] bg-white text-[#718A76] shadow-[0_20px_50px_rgba(70,100,75,0.12)]">
                                    <Syringe size={76} strokeWidth={1.15} />
                                    <div className="absolute -bottom-3 -left-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#62527A] text-white shadow-lg">
                                        <ShieldCheck size={23} />
                                    </div>
                                </div>

                                <div className="absolute right-0 top-7 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#718A76] shadow-sm sm:right-8">
                                    پیشگیری و آگاهی
                                </div>

                                <div className="absolute bottom-5 left-0 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#62527A] shadow-sm sm:left-8">
                                    سلامت کودک
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="mt-4 text-xs leading-7 text-[#928B95]">
                        معلومات واکسیناسیون باید مطابق برنامه رسمی وزارت صحت عامه
                        و توصیه کارکنان صحی محل بررسی شود.
                    </p>
                </div>
            </section>

            {/* Articles and reminders */}
            <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">

                    {/* Articles */}
                    <div className="rounded-[26px] border border-[#EDE7F0] bg-white p-7 sm:p-9">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
                            <BookOpen size={27} />
                        </div>

                        <span className="mt-6 block text-xs font-bold text-[#9A8BA7]">
                            کتابخانه معلومات
                        </span>

                        <h2 className="mt-2 text-xl font-black leading-8 text-[#302B36] sm:text-2xl">
                            معلومات معتبر، همیشه در دسترس شما
                        </h2>

                        <p className="mt-3 text-sm leading-8 text-[#827C86]">
                            مقالات آموزشی را بر اساس موضوع مورد نیازتان مطالعه کنید؛
                            از تغذیه در بارداری گرفته تا شیردهی و مراقبت از نوزاد.
                        </p>

                        <div className="mt-6 space-y-3">
                            {[
                                "مراقبت‌های دوران بارداری",
                                "تغذیه و سلامت مادر",
                                "شیردهی و مراقبت از نوزاد",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-3 text-sm text-[#68616D]">
                                    <CheckCircle2 size={17} className="shrink-0 text-[#9EB7A5]" />
                                    {item}
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/articles"
                            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#62527A] hover:text-[#423451]"
                        >
                            ورود به کتابخانه مقالات
                            <ArrowLeft size={17} />
                        </Link>
                    </div>

                    {/* Reminders */}
                    <div
                        id="reminders"
                        className="rounded-[26px] bg-[#62527A] p-7 text-white sm:p-9"
                    >
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
                            <BellRing size={27} />
                        </div>

                        <span className="mt-6 block text-xs font-bold text-[#D7CBE3]">
                            برنامه‌ریزی مراقبت
                        </span>

                        <h2 className="mt-2 text-xl font-black leading-8 sm:text-2xl">
                            هیچ زمان مهمی را فراموش نکنید
                        </h2>

                        <p className="mt-3 text-sm leading-8 text-white/75">
                            یادآورها می‌توانند به مادر کمک کنند تا زمان معاینات،
                            مراقبت‌های دوره‌ای و کارهای مهم مربوط به خود و کودک
                            را منظم‌تر دنبال کند.
                        </p>

                        <div className="mt-6 space-y-4">
                            <div className="flex items-center gap-3 rounded-xl bg-white/10 p-4">
                                <CalendarCheck size={20} className="shrink-0 text-[#D9CBE8]" />
                                <span className="text-sm">یادآوری زمان معاینات صحی</span>
                            </div>

                            <div className="flex items-center gap-3 rounded-xl bg-white/10 p-4">
                                <Clock3 size={20} className="shrink-0 text-[#D9CBE8]" />
                                <span className="text-sm">پیگیری زمان‌های مهم مراقبت</span>
                            </div>

                            <div className="flex items-center gap-3 rounded-xl bg-white/10 p-4">
                                <Baby size={20} className="shrink-0 text-[#D9CBE8]" />
                                <span className="text-sm">توجه به نیازهای مادر و کودک</span>
                            </div>
                        </div>

                        <p className="mt-6 text-xs leading-7 text-white/65">
                            فعال‌سازی یادآورهای شخصی نیازمند پیاده‌سازی سیستم ثبت
                            برنامه و ارسال اعلان در اپلیکیشن است.
                        </p>
                    </div>
                </div>
            </section>

            {/* AI assistant call to action */}
            <section className="px-4 pb-20 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#E9E1EF] bg-[#F0ECF5]">
                    <div className="relative flex flex-col items-start justify-between gap-8 p-7 sm:p-10 lg:flex-row lg:items-center lg:p-14">
                        <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-[#AFA0C8]/20 blur-3xl" />

                        <div className="relative max-w-2xl">
                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#62527A] shadow-sm">
                                <BrainCircuit size={28} />
                            </div>

                            <span className="text-xs font-bold text-[#817093]">
                                دستیار هوشمند مادر
                            </span>

                            <h2 className="mt-3 text-2xl font-black leading-[1.7] text-[#302B36] sm:text-3xl">
                                پرسشی دارید؟ از دستیار هوشمند بپرسید
                            </h2>

                            <p className="mt-3 text-sm leading-8 text-[#77717F]">
                                درباره موضوعات مربوط به بارداری، تغذیه، شیردهی
                                و مراقبت از کودک پرسش کنید و معلومات آموزشی دریافت نمایید.
                            </p>
                        </div>

                        <Link
                            href="/ai-assistant"
                            className="relative inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#62527A] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#62527A]/15 transition hover:-translate-y-1 hover:bg-[#514265]"
                        >
                            <Sparkles size={19} />
                            شروع گفت‌وگو
                            <ArrowLeft size={17} />
                        </Link>
                    </div>
                </div>

                <p className="mx-auto mt-5 max-w-3xl text-center text-xs leading-7 text-[#928B95]">
                    دستیار هوشمند مادر برای آگاهی و آموزش طراحی شده است و جایگزین
                    تشخیص، نسخه یا مشوره مستقیم داکتر و کارکنان صحی نمی‌باشد.
                    در صورت بروز علایم خطر، به مرکز صحی مراجعه کنید.
                </p>
            </section>
        </main>
    );
}
