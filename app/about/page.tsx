
import Image from "next/image";
import Link from "next/link";
import {
    HeartHandshake,
    Baby,
    BookOpen,
    CalendarDays,
    Calculator,
    ShieldCheck,
    Sparkles,
    Smartphone,
    Globe2,
    Target,
    Eye,
    Lightbulb,
    ArrowLeft,
    CheckCircle2,
    Users,
    MessageCircle,
    Sprout,
    Activity,
    Stethoscope,
    BookMarked,
    Clock3,
    MonitorSmartphone,
} from "lucide-react";

export const metadata = {
    title: "درباره ما | مادر",
    description:
        "با پلتفرم مادر آشنا شوید؛ فضایی برای آموزش، آگاهی‌دهی و حمایت از صحت مادر و طفل.",
}
import LOGO from "../../public/images/لوگوی مادر و کودک.svg";

const features = [
    {
        icon: CalendarDays,
        title: "پیگیری دوران بارداری",
        description:
            "آشنایی با مراحل مختلف بارداری، تغییرات بدن مادر و نکات مهم مراقبتی در هفته‌های بارداری.",
    },
    {
        icon: Calculator,
        title: "محاسبه‌گرهای صحی",
        description:
            "استفاده از ابزارهای ابتدایی برای محاسبه تاریخ احتمالی ولادت، شاخص توده بدنی و سایر موارد مرتبط.",
    },
    {
        icon: BookOpen,
        title: "کتابخانه آموزشی",
        description:
            "دسترسی به مقالات و مطالب آموزشی درباره بارداری، ولادت، مراقبت از مادر و رشد طفل.",
    },
    {
        icon: Baby,
        title: "مراقبت از نوزاد",
        description:
            "آشنایی با تغذیه، خواب، حفظ‌الصحه، واکسیناسیون و مراقبت‌های ابتدایی نوزاد.",
    },
    {
        icon: Activity,
        title: "ابزارهای پیگیری",
        description:
            "ثبت و پیگیری بعضی فعالیت‌ها و تغییرات مرتبط با بارداری، صحت مادر و مراقبت از طفل.",
    },
    {
        icon: HeartHandshake,
        title: "صحت مادر",
        description:
            "مطالعه درباره مراقبت‌های پس از ولادت، شیردهی، تغذیه و اهمیت صحت جسمی و روانی مادر.",
    },
];

const futureFeatures = [
    "توسعه نسخه موبایل برای دسترسی آسان‌تر مادران",
    "بهبود ابزارهای پیگیری بارداری و رشد طفل",
    "افزودن مطالب، مقالات و ویدیوهای آموزشی بیشتر",
    "توسعه امکانات یادآوری و اعلان‌های صحی",
    "بهبود دسترسی به معلومات و خدمات صحی",
    "توسعه امکانات هوشمند برای راهنمایی آموزشی",
];

const values = [
    {
        icon: ShieldCheck,
        title: "معلومات قابل اعتماد",
        description:
            "تلاش برای ارائه مطالب آموزشی روشن و مبتنی بر منابع معتبر صحی.",
    },
    {
        icon: Users,
        title: "توجه به نیاز مادران",
        description:
            "طراحی امکانات با در نظر گرفتن نیازها و شرایط مادران، به‌ویژه در افغانستان.",
    },
    {
        icon: Globe2,
        title: "دسترسی آسان",
        description:
            "فراهم‌سازی تجربه ساده و قابل فهم برای استفاده‌کنندگان.",
    },
];

function BrandLogo({
    className = "",
    priority = false,
}: {
    className?: string;
    priority?: boolean;
}) {
    return (
        <Image
            src={LOGO}
            alt="لوگوی اصلی مادر و نوزاد"
            width={400}
            height={400}
            priority={priority}
            className={`object-contain ${className}`}
        />
    );
}

function SectionHeading({
    eyebrow,
    title,
    description,
}: {
    eyebrow: string;
    title: string;
    description: string;
}) {
    return (
        <div className="mb-12 max-w-2xl">
            <span className="text-sm font-bold text-[#8B7BA3]">
                {eyebrow}
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-[1.7] text-[#302B36] md:text-4xl">
                {title}
            </h2>

            <p className="mt-4 text-sm leading-9 text-[#817A87]">
                {description}
            </p>
        </div>
    );
}

export default function AboutPage() {
    return (
        <main
            dir="rtl"
            className="min-h-screen overflow-hidden bg-[#FBF9F6] text-[#302B36]"
        >
            {/* HERO SECTION */}
            <section className="relative px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
                <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#AFA0C8]/15 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div>
                        <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#AFA0C8]/40 bg-white/80 px-4 py-2.5">
                            <BrandLogo className="h-7 w-7" />
                            <span className="text-sm font-bold text-[#62527A]">
                                همراه مادر در مسیر مراقبت و آگاهی
                            </span>
                        </div>

                        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.7] tracking-tight md:text-5xl lg:text-6xl">
                            درباره
                            <span className="text-[#62527A]"> مادر </span>
                            بیشتر بدانید
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-9 text-[#716B77] md:text-lg">
                            مادر یک پلتفرم آموزشی و آگاهی‌دهی در زمینه صحت مادر و طفل
                            است که با هدف فراهم‌سازی معلومات قابل فهم و کاربردی برای
                            مادران، به‌ویژه مادران افغانستان، ایجاد شده است.
                        </p>

                        <p className="mt-4 max-w-xl text-sm leading-9 text-[#817A87]">
                            ما باور داریم که دسترسی به معلومات صحی درست و قابل فهم،
                            می‌تواند به مادران کمک کند تا با آگاهی بیشتر از خود و
                            اطفال‌شان مراقبت کنند.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">
                            <Link
                                href="/articles"
                                className="inline-flex items-center gap-2 rounded-2xl bg-[#62527A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#504264]"
                            >
                                مطالعه مطالب آموزشی
                                <ArrowLeft size={17} />
                            </Link>

                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 rounded-2xl border border-[#DCD5E5] bg-white px-6 py-3.5 text-sm font-bold text-[#62527A] transition hover:bg-[#F3EFF7]"
                            >
                                صفحه اصلی
                            </Link>
                        </div>
                    </div>

                    {/* BRAND CARD */}
                    <div className="relative mx-auto w-full max-w-lg">
                        <div className="absolute -inset-5 rounded-[3rem] bg-[#AFA0C8]/20 blur-2xl" />

                        <div className="relative overflow-hidden rounded-[2.5rem] border border-white bg-white p-7 shadow-[0_25px_80px_rgba(48,43,54,0.09)] md:p-10">
                            <div className="flex items-center justify-between">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0ECF5] p-2">
                                    <BrandLogo className="h-full w-full" />
                                </div>

                                <span className="rounded-full bg-[#EAF1EB] px-4 py-2 text-xs font-bold text-[#587561]">
                                    پروژه در حال توسعه
                                </span>
                            </div>

                            <div className="py-12 text-center">
                                <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border border-[#E5DEED] bg-[#F5F1F8] p-7">
                                    <BrandLogo
                                        className="h-full w-full"
                                        priority
                                    />
                                </div>

                                <h2 className="mt-7 text-3xl font-extrabold text-[#62527A]">
                                    مادر
                                </h2>

                                <p className="mt-3 text-sm leading-8 text-[#817A87]">
                                    آگاهی بیشتر، مراقبت بهتر و آینده سالم‌تر
                                </p>
                            </div>

                            <div className="grid grid-cols-3 gap-3 border-t border-[#F0ECF2] pt-6">
                                <div className="text-center">
                                    <BookOpen className="mx-auto text-[#62527A]" size={22} />
                                    <p className="mt-2 text-xs font-semibold text-[#716B77]">
                                        آموزش
                                    </p>
                                </div>

                                <div className="text-center">
                                    <Stethoscope className="mx-auto text-[#62527A]" size={22} />
                                    <p className="mt-2 text-xs font-semibold text-[#716B77]">
                                        آگاهی صحی
                                    </p>
                                </div>

                                <div className="text-center">
                                    <Baby className="mx-auto text-[#62527A]" size={22} />
                                    <p className="mt-2 text-xs font-semibold text-[#716B77]">
                                        مراقبت طفل
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT MADAR */}
            <section className="px-5 py-20 md:px-10">
                <div className="mx-auto max-w-7xl">
                    <SectionHeading
                        eyebrow="آشنایی با مادر"
                        title="چرا مادر ایجاد شد؟"
                        description="مادر با یک هدف ساده اما مهم آغاز شده است: فراهم‌کردن دسترسی آسان‌تر به معلومات آموزشی و آگاهی‌دهی درباره صحت مادر و طفل."
                    />

                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="rounded-[2rem] border border-[#EAE4EF] bg-white p-8 md:p-10">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
                                <Target size={27} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold">
                                مأموریت ما
                            </h3>

                            <p className="mt-4 text-sm leading-9 text-[#817A87]">
                                مأموریت ما کمک به افزایش آگاهی مادران از طریق ارائه
                                مطالب آموزشی، ابزارهای ساده و معلومات قابل فهم درباره
                                بارداری، ولادت، مراقبت پس از ولادت و صحت طفل است.
                            </p>
                        </div>

                        <div className="rounded-[2rem] border border-[#EAE4EF] bg-white p-8 md:p-10">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF2ED] text-[#64816C]">
                                <Eye size={27} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold">
                                چشم‌انداز ما
                            </h3>

                            <p className="mt-4 text-sm leading-9 text-[#817A87]">
                                چشم‌انداز ما ساختن یک پلتفرم قابل دسترس، ساده و مفید
                                است که مادران بتوانند در مراحل مختلف زندگی خود و
                                اطفال‌شان از آن برای یادگیری و افزایش آگاهی استفاده کنند.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* VALUES */}
            <section className="bg-white px-5 py-20 md:px-10">
                <div className="mx-auto max-w-7xl">
                    <SectionHeading
                        eyebrow="ارزش‌های ما"
                        title="اصولی که بر اساس آن کار می‌کنیم"
                        description="در مسیر توسعه مادر، تلاش می‌کنیم این اصول را در طراحی امکانات، تهیه مطالب و تجربه استفاده‌کنندگان در نظر بگیریم."
                    />

                    <div className="grid gap-5 md:grid-cols-3">
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={value.title}
                                    className="rounded-[1.75rem] border border-[#EEE9F1] bg-[#FBF9F6] p-7"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEE9F5] text-[#62527A]">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-6 text-lg font-bold">
                                        {value.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-8 text-[#817A87]">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CURRENT FEATURES */}
            <section className="px-5 py-20 md:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <span className="text-sm font-bold text-[#8B7BA3]">
                                نسخه فعلی پلتفرم
                            </span>

                            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                                امکانات ابتدایی مادر
                            </h2>

                            <p className="mt-4 max-w-2xl text-sm leading-8 text-[#817A87]">
                                در نسخه ابتدایی MADAR، مجموعه‌ای از امکانات آموزشی
                                و ابزارهای کاربردی فراهم شده است. این امکانات نقطه
                                آغاز مسیر توسعه مادر هستند و به مرور زمان گسترش خواهند یافت.
                            </p>
                        </div>

                        <span className="w-fit rounded-full bg-[#F1EDF5] px-5 py-2.5 text-xs font-bold text-[#62527A]">
                            نسخه ابتدایی
                        </span>
                    </div>

                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="group rounded-[1.75rem] border border-[#EEE9F1] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C8BBD8] hover:shadow-xl hover:shadow-[#62527A]/5"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEE9F5] text-[#62527A] transition group-hover:bg-[#62527A] group-hover:text-white">
                                        <Icon size={23} />
                                    </div>

                                    <span className="mt-6 block text-xs font-bold text-[#AFA0C8]">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <h3 className="mt-2 text-lg font-bold">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-8 text-[#817A87]">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-9 flex gap-4 rounded-2xl border border-[#E8E1EF] bg-[#F7F4F9] p-5">
                        <Lightbulb
                            size={24}
                            className="mt-1 shrink-0 text-[#62527A]"
                        />

                        <p className="text-sm leading-8 text-[#716B77]">
                            امکاناتی که در حال حاضر در مادر مشاهده می‌کنید،
                            امکانات ابتدایی و آموزشی این پلتفرم هستند. بعضی از
                            بخش‌ها ممکن است هنوز در حال تکمیل و بهبود باشند.
                        </p>
                    </div>
                </div>
            </section>

            {/* MOBILE APP DEVELOPMENT */}
            <section className="px-5 py-20 md:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="overflow-hidden rounded-[2.5rem] bg-[#302B36] p-8 text-white md:p-12 lg:p-16">
                        <div className="grid items-center gap-12 lg:grid-cols-2">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-[#D8CDE5]">
                                    <Sparkles size={15} />
                                    مرحله بعدی توسعه
                                </div>

                                <h2 className="mt-7 text-3xl font-extrabold leading-[1.7] md:text-4xl">
                                    اپلیکیشن موبایل مادر نیز در حال ساخت است
                                </h2>

                                <p className="mt-5 text-sm leading-9 text-white/65">
                                    در کنار توسعه نسخه وب، روی ساخت اپلیکیشن موبایل
                                    MADAR نیز کار می‌کنیم تا مادران بتوانند در آینده
                                    از طریق تلفن همراه خود به امکانات و مطالب آموزشی
                                    دسترسی آسان‌تری داشته باشند.
                                </p>

                                <p className="mt-4 text-sm leading-9 text-white/65">
                                    هدف ما این است که استفاده از مادر ساده‌تر شود و
                                    دسترسی به معلومات ضروری، به‌خصوص برای مادرانی که
                                    دسترسی محدود به منابع آموزشی دارند، آسان‌تر گردد.
                                </p>

                                <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-3">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 p-1.5">
                                        <BrandLogo className="h-full w-full" />
                                    </span>

                                    <div>
                                        <p className="text-sm font-bold">
                                            اپلیکیشن موبایل مادر
                                        </p>

                                        <p className="mt-1 text-xs text-white/55">
                                            در حال توسعه
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* MOBILE MOCKUP */}
                            <div className="relative mx-auto flex w-full max-w-sm justify-center">
                                <div className="absolute h-64 w-64 rounded-full bg-[#AFA0C8]/20 blur-3xl" />

                                <div className="relative w-64 rounded-[2.8rem] border-[7px] border-[#62527A] bg-[#FBF9F6] p-4 shadow-2xl">
                                    <div className="mx-auto mb-7 h-2 w-16 rounded-full bg-[#D7D0DE]" />

                                    <div className="flex h-36 items-center justify-center rounded-3xl bg-[#F0ECF5] p-5">
                                        <BrandLogo className="h-full w-full" />
                                    </div>

                                    <h3 className="mt-6 text-center text-2xl font-extrabold text-[#62527A]">
                                        مادر
                                    </h3>

                                    <p className="mt-2 text-center text-xs leading-7 text-[#817A87]">
                                        مراقبت، آگاهی و همراهی
                                    </p>

                                    <div className="mt-6 space-y-3">
                                        <div className="h-3 rounded-full bg-[#E8E2ED]" />
                                        <div className="h-3 w-3/4 rounded-full bg-[#E8E2ED]" />
                                        <div className="h-3 w-1/2 rounded-full bg-[#E8E2ED]" />
                                    </div>

                                    <div className="mt-7 rounded-2xl bg-[#62527A] p-3 text-center text-xs font-bold text-white">
                                        تجربه‌ای در حال ساخت
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FUTURE PLANS */}
            <section className="bg-white px-5 py-20 md:px-10">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
                    <div>
                        <span className="text-sm font-bold text-[#8B7BA3]">
                            مسیر پیش‌رو
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold leading-[1.7] md:text-4xl">
                            برنامه‌های آینده مادر
                        </h2>

                        <p className="mt-5 text-sm leading-9 text-[#817A87]">
                            MADAR یک پروژه در حال توسعه است. می‌خواهیم با توجه
                            به نیازهای مادران و بازخورد استفاده‌کنندگان، امکانات
                            آن را به مرور بهتر و کامل‌تر بسازیم.
                        </p>

                        <div className="mt-8 space-y-4">
                            {futureFeatures.map((item) => (
                                <div key={item} className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={20}
                                        className="mt-1 shrink-0 text-[#789780]"
                                    />

                                    <p className="text-sm leading-7 text-[#716B77]">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[2rem] bg-[#F6F3F8] p-8 md:p-10">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2 shadow-sm">
                            <BrandLogo className="h-full w-full" />
                        </div>

                        <h3 className="mt-7 text-2xl font-extrabold">
                            ما در مسیر رشد هستیم
                        </h3>

                        <p className="mt-4 text-sm leading-9 text-[#817A87]">
                            توسعه مادر یک مسیر مرحله‌به‌مرحله است. ما تلاش می‌کنیم
                            امکانات جدید را با در نظر گرفتن نیازهای واقعی مادران،
                            کیفیت معلومات و آسانی استفاده اضافه کنیم.
                        </p>

                        <div className="mt-8 rounded-2xl bg-white p-5">
                            <div className="flex items-center gap-3">
                                <MonitorSmartphone size={22} className="text-[#62527A]" />

                                <div>
                                    <p className="font-bold">توسعه نسخه‌های جدید</p>
                                    <p className="mt-1 text-xs leading-6 text-[#918A96]">
                                        بهبود تجربه استفاده در وب و موبایل
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 rounded-2xl bg-white p-5">
                            <div className="flex items-center gap-3">
                                <Users size={22} className="text-[#62527A]" />

                                <div>
                                    <p className="font-bold">توجه به نیاز مادران</p>
                                    <p className="mt-1 text-xs leading-6 text-[#918A96]">
                                        بهبود پلتفرم بر اساس نیازها و بازخورد کاربران
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* HEALTH DISCLAIMER */}
            <section className="px-5 py-16 md:px-10">
                <div className="mx-auto max-w-7xl rounded-[2rem] border border-[#DCE7DD] bg-[#EDF3ED] p-7 md:p-9">
                    <div className="flex flex-col gap-5 md:flex-row md:items-start">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#64816C]">
                            <ShieldCheck size={25} />
                        </div>

                        <div>
                            <h3 className="text-xl font-extrabold text-[#405B47]">
                                یک نکته مهم درباره معلومات صحی
                            </h3>

                            <p className="mt-3 text-sm leading-9 text-[#607565]">
                                مطالب و ابزارهای مادر با هدف آموزش و افزایش آگاهی
                                تهیه می‌شوند و جایگزین معاینات، تشخیص یا مشوره داکتر
                                و قابله نیستند. در صورت بروز علایم نگران‌کننده یا
                                وضعیت عاجل، باید هرچه زودتر به مرکز صحی یا شفاخانه
                                مراجعه کنید.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT / CTA */}
            <section className="px-5 pb-24 pt-8 md:px-10">
                <div className="mx-auto max-w-4xl text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E5DEED] bg-white p-3 shadow-sm">
                        <BrandLogo className="h-full w-full" />
                    </div>

                    <h2 className="mt-7 text-3xl font-extrabold md:text-4xl">
                        همراه ما در این مسیر باشید
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-[#817A87]">
                        مادر هنوز در حال رشد و توسعه است. پیشنهادها، نظریات
                        و بازخوردهای شما می‌توانند در بهترشدن این پلتفرم و
                        فراهم‌سازی تجربه‌ای مفیدتر برای مادران نقش مهمی داشته باشند.
                    </p>

                    <Link
                        href="/"
                        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-[#62527A] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#504264]"
                    >
                        بازگشت به صفحه اصلی
                        <ArrowLeft size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
