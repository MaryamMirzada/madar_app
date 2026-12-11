
"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
    Activity,
    AlertCircle,
    Baby,
    BookOpen,
    CalendarDays,
    CalendarHeart,
    CheckCircle2,
    ChevronLeft,
    Clock3,
    FileText,
    Heart,
    HeartPulse,
    Info,
    PlayCircle,
    ShieldCheck,
    Stethoscope,
    X,
} from "lucide-react";

import PregnancyVideoLibrary from "../../../components/pregnancy/PregnancyVideoLibrary/PregnancyVideoLibrary";

const PROFILE_KEY = "madar-health-profile";
const HISTORY_KEY = "madar-pregnancy-history";

type PregnancyHistory = {
    firstChild: string;
    previousPregnancies: number;
    previousBirths: number;
    previousCesarean: string;
    previousComplications: string;
    additionalNotes: string;
};

type Article = {
    id: number;
    title: string;
    category: string;
    description: string;
    fromWeek: number;
    toWeek: number;
    readingTime: string;
    content: string[];
};

type Checkup = {
    week: number;
    title: string;
    description: string;
    tests: string[];
    note?: string;
};

type Tab = "all" | "articles" | "videos";

const DEFAULT_HISTORY: PregnancyHistory = {
    firstChild: "",
    previousPregnancies: 0,
    previousBirths: 0,
    previousCesarean: "",
    previousComplications: "",
    additionalNotes: "",
};

/* -----------------------------------------
   Date helpers
----------------------------------------- */

function parseDate(value?: string): Date | null {
    if (!value) return null;

    const parts = value.split("-").map(Number);

    if (
        parts.length !== 3 ||
        parts.some((part) => !Number.isInteger(part))
    ) {
        return null;
    }

    const [year, month, day] = parts;
    const date = new Date(year, month - 1, day);

    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return null;
    }

    return date;
}

function dateDifference(first: Date, second: Date): number {
    const a = new Date(
        first.getFullYear(),
        first.getMonth(),
        first.getDate()
    );

    const b = new Date(
        second.getFullYear(),
        second.getMonth(),
        second.getDate()
    );

    return Math.round(
        (b.getTime() - a.getTime()) / 86400000
    );
}

function formatDate(date: Date): string {
    return new Intl.DateTimeFormat("fa-AF", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(date);
}

function faNumber(value: number): string {
    return new Intl.NumberFormat("fa-AF").format(value);
}

function getPregnancyInfo(dueDateValue: string) {
    const dueDate = parseDate(dueDateValue);

    if (!dueDate) return null;

    const today = new Date();
    const remainingDays = dateDifference(today, dueDate);
    const passedDays = 280 - remainingDays;

    if (passedDays < 0 || passedDays > 294) {
        return null;
    }

    const weeks = Math.floor(passedDays / 7);
    const days = passedDays % 7;

    return {
        weeks,
        days,
        currentWeek: weeks + 1,
        remainingDays,
        dueDate,
        progress: Math.min(
            100,
            Math.max(0, (passedDays / 280) * 100)
        ),
    };
}

/* -----------------------------------------
   Week-specific checkups
----------------------------------------- */

const CHECKUPS: Checkup[] = [
    {
        week: 8,
        title: "نخستین معاینهٔ بارداری",
        description:
            "اگر هنوز معاینهٔ نخست را انجام نداده‌اید، برای بررسی وضعیت عمومی مادر و بارداری به مرکز صحی مراجعه کنید.",
        tests: [
            "اندازه‌گیری فشار خون و وزن",
            "آزمایش خون برای بررسی کم‌خونی",
            "تعیین گروپ خون و Rh",
            "آزمایش‌های HIV، سفلیس و هپاتیت B طبق امکانات و پروتوکول مرکز صحی",
            "آزمایش ادرار",
            "بررسی سابقهٔ صحی و بارداری‌های قبلی",
        ],
        note:
            "نخستین تماس مراقبت بارداری باید در سه‌ماههٔ اول و ترجیحاً تا هفتهٔ ۱۲ انجام شود.",
    },
    {
        week: 12,
        title: "بررسی پایان سه‌ماههٔ اول",
        description:
            "ارزیابی رشد ابتدایی جنین و مرور نتایج معاینات نخست.",
        tests: [
            "بررسی فشار خون و وزن مادر",
            "مرور نتایج آزمایش‌های قبلی",
            "بررسی نیاز به سونوگرافی و تعیین سن دقیق بارداری",
            "مشوره دربارهٔ تغذیه و مراقبت‌های روزانه",
        ],
    },
    {
        week: 18,
        title: "بررسی رشد و ساختمان جنین",
        description:
            "در این دوره ممکن است سونوگرافی بررسی ساختمان جنین پیشنهاد شود.",
        tests: [
            "بررسی رشد و ساختمان اعضای جنین با سونوگرافی",
            "بررسی جفت و مقدار مایع اطراف جنین",
            "اندازه‌گیری فشار خون مادر",
        ],
        note:
            "سونوگرافی بررسی ساختمان جنین معمولاً در هفته‌های ۱۸ تا ۲۲ انجام می‌شود.",
    },
    {
        week: 20,
        title: "معاینهٔ هفتهٔ بیستم",
        description:
            "یکی از زمان‌های مهم پیگیری بارداری برای بررسی وضعیت مادر و جنین.",
        tests: [
            "اندازه‌گیری فشار خون",
            "بررسی وزن و وضعیت عمومی مادر",
            "مرور نتیجهٔ سونوگرافی، در صورت انجام",
            "بررسی علایم و شکایت‌های مادر",
        ],
    },
    {
        week: 24,
        title: "بررسی قند خون بارداری",
        description:
            "زمان مناسب برای برنامه‌ریزی آزمایش دیابت بارداری.",
        tests: [
            "آزمایش قند خون بارداری طبق روش مرکز صحی",
            "اندازه‌گیری فشار خون",
            "بررسی رشد رحم و جنین",
            "بررسی تغذیه و افزایش وزن مادر",
        ],
        note:
            "آزمایش دیابت بارداری معمولاً در هفته‌های ۲۴ تا ۲۸ انجام می‌شود.",
    },
    {
        week: 26,
        title: "معاینهٔ هفتهٔ بیست‌وششم",
        description:
            "بررسی وضعیت عمومی مادر و پیگیری نتایج آزمایش قند خون.",
        tests: [
            "اندازه‌گیری فشار خون",
            "بررسی وزن مادر",
            "مرور نتیجهٔ آزمایش قند خون، در صورت انجام",
            "بررسی رشد جنین",
            "بررسی علایم غیرعادی",
        ],
    },
    {
        week: 28,
        title: "بررسی سه‌ماههٔ سوم",
        description:
            "در این مرحله مراقبت‌های مربوط به سه‌ماههٔ سوم آغاز می‌شود.",
        tests: [
            "بررسی فشار خون و کم‌خونی در صورت نیاز",
            "بررسی گروپ Rh مادر و نیاز احتمالی به آمپول Anti-D",
            "مرور نتیجهٔ آزمایش قند خون",
            "مشوره دربارهٔ حرکات جنین",
        ],
        note:
            "Anti-D برای مادران دارای Rh منفی و بر اساس ارزیابی و پروتوکول مرکز صحی مطرح می‌شود.",
    },
    {
        week: 30,
        title: "معاینهٔ هفتهٔ سی‌ام",
        description:
            "پیگیری رشد جنین و وضعیت جسمی مادر.",
        tests: [
            "اندازه‌گیری فشار خون",
            "بررسی وزن مادر",
            "اندازه‌گیری ارتفاع رحم برای پیگیری رشد جنین",
            "بررسی حرکات جنین",
            "بررسی ورم و علایم هشداردهنده",
        ],
    },
    {
        week: 34,
        title: "معاینهٔ هفتهٔ سی‌وچهارم",
        description:
            "آمادگی برای هفته‌های پایانی بارداری و بررسی وضعیت جنین.",
        tests: [
            "اندازه‌گیری فشار خون",
            "بررسی رشد و وضعیت قرارگیری جنین",
            "بررسی حرکات جنین",
            "مرور برنامهٔ ولادت و دسترسی به مرکز صحی",
        ],
    },
    {
        week: 36,
        title: "بررسی هفتهٔ سی‌وششم",
        description:
            "بررسی وضعیت جنین و آمادگی مادر برای ولادت.",
        tests: [
            "اندازه‌گیری فشار خون",
            "بررسی وضعیت قرارگیری جنین",
            "بررسی رشد جنین",
            "مرور علایم آغاز ولادت",
            "آزمایش استرپتوکوک گروه B در صورت پیشنهاد و موجودیت در پروتوکول محلی",
        ],
    },
    {
        week: 38,
        title: "معاینهٔ هفتهٔ سی‌وهشتم",
        description:
            "پیگیری نزدیک‌تر مادر و جنین در روزهای نزدیک به ولادت.",
        tests: [
            "اندازه‌گیری فشار خون",
            "بررسی حرکات جنین",
            "بررسی وضعیت و قرارگیری جنین",
            "مرور برنامهٔ انتقال به مرکز صحی",
            "بررسی علایم آغاز ولادت",
        ],
    },
    {
        week: 40,
        title: "معاینهٔ هفتهٔ چهلم",
        description:
            "اگر ولادت هنوز آغاز نشده باشد، دربارهٔ ادامهٔ مراقبت و مراحل بعدی با داکتر یا قابله مشوره کنید.",
        tests: [
            "بررسی وضعیت مادر و جنین",
            "اندازه‌گیری فشار خون",
            "بررسی حرکات جنین",
            "ارزیابی نیاز به بررسی‌های بیشتر و برنامهٔ بعدی ولادت",
        ],
        note:
            "اگر از تاریخ احتمالی ولادت گذشته‌اید، برای ارزیابی به مرکز صحی مراجعه کنید.",
    },
];

function getRelevantCheckups(week: number) {
    return CHECKUPS.filter(
        (item) =>
            item.week >= Math.max(1, week - 1) &&
            item.week <= week + 2
    );
}

/* -----------------------------------------
   Articles
----------------------------------------- */

const ARTICLES: Article[] = [
    {
        id: 1,
        title: "مراقبت‌های مهم در آغاز بارداری",
        category: "سه‌ماههٔ اول",
        description:
            "از نخستین هفته‌های بارداری چگونه از صحت خود و جنین مراقبت کنید؟",
        fromWeek: 1,
        toWeek: 13,
        readingTime: "۵ دقیقه",
        content: [
            "در هفته‌های نخست بارداری، بدن مادر تغییرات زیادی را تجربه می‌کند. مراجعهٔ زودهنگام به مرکز صحی کمک می‌کند تا وضعیت عمومی مادر بررسی و نیازهای صحی او مشخص شود.",
            "در نخستین معاینه، داکتر یا قابله دربارهٔ سابقهٔ صحی، داروهای مصرفی، بارداری‌های قبلی و علایم فعلی پرسش می‌کند. اندازه‌گیری فشار خون، بررسی وزن و آزمایش‌های لازم نیز ممکن است انجام شود.",
            "غذای متنوع و سالم، نوشیدن آب کافی، استراحت مناسب و پیروی از مشورهٔ داکتر یا قابله اهمیت دارد. دربارهٔ مکمل‌های آهن و فولیک اسید مطابق توصیهٔ کارمند صحی عمل کنید.",
            "در صورت خون‌ریزی، درد شدید شکم، غش یا ضعف شدید، مراجعهٔ فوری به مرکز صحی ضروری است.",
        ],
    },
    {
        id: 2,
        title: "تهوع و استفراغ در دوران بارداری",
        category: "تغذیه و سلامت",
        description:
            "راهکارهای ساده برای مدیریت تهوع در ماه‌های نخست بارداری.",
        fromWeek: 1,
        toWeek: 16,
        readingTime: "۴ دقیقه",
        content: [
            "تهوع در اوایل بارداری برای بسیاری از مادران رخ می‌دهد و ممکن است در ساعات مختلف روز احساس شود.",
            "خوردن وعده‌های کوچک و منظم، پرهیز از غذاهایی که بوی آن‌ها باعث تهوع می‌شود و نوشیدن مایعات در مقدار کم و دفعات بیشتر ممکن است کمک‌کننده باشد.",
            "اگر مادر نمی‌تواند آب یا غذا را نگه دارد، ادرار بسیار کم شده یا ضعف شدید دارد، باید به مرکز صحی مراجعه کند.",
            "بدون مشورهٔ داکتر یا قابله از دواهای ضد تهوع استفاده نکنید.",
        ],
    },
    {
        id: 3,
        title: "سونوگرافی بررسی ساختمان جنین",
        category: "رشد جنین",
        description:
            "چرا سونوگرافی هفته‌های میانی بارداری اهمیت دارد؟",
        fromWeek: 18,
        toWeek: 23,
        readingTime: "۵ دقیقه",
        content: [
            "سونوگرافی بررسی ساختمان جنین معمولاً در هفته‌های ۱۸ تا ۲۲ بارداری پیشنهاد می‌شود.",
            "در این بررسی، ساختمان بخش‌های مختلف بدن جنین، رشد او، وضعیت جفت و مقدار مایع اطراف جنین ارزیابی می‌شود.",
            "این بررسی جایگزین معاینات منظم بارداری نیست. نتیجه باید توسط کارمند صحی بررسی و برای مادر توضیح داده شود.",
            "اگر انجام سونوگرافی در محل زندگی شما ممکن نیست، دربارهٔ گزینه‌های موجود با مرکز صحی مشوره کنید.",
        ],
    },
    {
        id: 4,
        title: "دیابت بارداری و کنترل قند خون",
        category: "آزمایش‌ها",
        description:
            "آشنایی با آزمایش قند خون در دوران بارداری.",
        fromWeek: 24,
        toWeek: 28,
        readingTime: "۶ دقیقه",
        content: [
            "دیابت بارداری نوعی افزایش قند خون است که در دوران بارداری تشخیص داده می‌شود. بعضی مادران هیچ نشانهٔ مشخصی ندارند؛ به همین دلیل آزمایش اهمیت دارد.",
            "آزمایش دیابت بارداری معمولاً در هفته‌های ۲۴ تا ۲۸ انجام می‌شود، اما زمان و روش آن ممکن است بر اساس وضعیت مادر و پروتوکول مرکز صحی فرق کند.",
            "اگر نتیجهٔ آزمایش غیرطبیعی باشد، داکتر یا قابله دربارهٔ تغذیه، فعالیت بدنی، پیگیری و درمان مناسب راهنمایی می‌کند.",
            "بدون مشورهٔ کارمند صحی رژیم غذایی بسیار محدود یا دوا را آغاز نکنید.",
        ],
    },
    {
        id: 5,
        title: "چگونه حرکات جنین را پیگیری کنیم؟",
        category: "سلامت جنین",
        description:
            "اهمیت توجه مادر به الگوی معمول حرکات طفل.",
        fromWeek: 24,
        toWeek: 42,
        readingTime: "۵ دقیقه",
        content: [
            "با پیشرفت بارداری، مادر معمولاً الگوی حرکت‌های جنین را بهتر می‌شناسد. توجه به تغییرات این الگو اهمیت دارد.",
            "اگر حرکت‌های جنین نسبت به حالت معمول کمتر شده یا تغییر واضح کرده است، منتظر روز بعد نمانید و همان وقت با مرکز صحی تماس بگیرید یا مراجعه کنید.",
            "برای بررسی کاهش حرکت جنین به دستگاه یا برنامهٔ تلفن همراه اکتفا نکنید. ارزیابی باید توسط کارمند صحی انجام شود.",
        ],
    },
    {
        id: 6,
        title: "آمادگی برای ولادت",
        category: "آمادگی ولادت",
        description:
            "چگونه پیش از آغاز دردهای ولادت برنامه‌ریزی کنیم؟",
        fromWeek: 30,
        toWeek: 42,
        readingTime: "۶ دقیقه",
        content: [
            "بهتر است پیش از هفته‌های پایانی بارداری، مرکز صحی مورد نظر و راه انتقال به آن را مشخص کنید.",
            "معلومات تماس شخص همراه، اسناد صحی، لباس مادر و طفل و وسایل ضروری را از قبل آماده کنید.",
            "خون‌ریزی، خروج آب، دردهای منظم و شدید یا کاهش حرکت جنین نیازمند تماس با مرکز صحی و ارزیابی است.",
            "دربارهٔ روش ولادت و گزینه‌های مراقبت با داکتر یا قابله گفت‌وگو کنید.",
        ],
    },
    {
        id: 7,
        title: "تغذیهٔ مناسب در دوران بارداری",
        category: "تغذیه",
        description:
            "مواد غذایی متنوع برای حفظ سلامت مادر و رشد جنین.",
        fromWeek: 1,
        toWeek: 42,
        readingTime: "۵ دقیقه",
        content: [
            "در دوران بارداری، استفاده از غذاهای متنوع شامل سبزیجات، میوه‌ها، حبوبات، غلات، لبنیات و منابع پروتین اهمیت دارد.",
            "غذاها را به شکل پاک و بهداشتی آماده کنید و از مصرف مواد غذایی خام یا نیم‌پخته و آب ناسالم خودداری کنید.",
            "دربارهٔ نیاز به آهن، فولیک اسید و سایر مکمل‌ها با داکتر یا قابله مشوره کنید.",
            "اگر بیماری، حساسیت غذایی یا محدودیت خاص دارید، برنامهٔ غذایی باید با راهنمایی کارمند صحی تنظیم شود.",
        ],
    },
    {
        id: 8,
        title: "نشانه‌های خطر در دوران بارداری",
        category: "سلامت مادر",
        description:
            "علایمی که نباید نادیده گرفته شوند.",
        fromWeek: 1,
        toWeek: 42,
        readingTime: "۴ دقیقه",
        content: [
            "خون‌ریزی از راه مهبل، درد شدید شکم، سردردی شدید، تاری دید، تشنج، تب شدید یا مشکل تنفس از نشانه‌هایی هستند که نیازمند ارزیابی فوری صحی می‌باشند.",
            "در هفته‌های بعدی بارداری، کاهش یا تغییر واضح حرکات جنین نیز باید فوراً بررسی شود.",
            "در صورت مشاهدهٔ این نشانه‌ها منتظر نوبت معاینه یا یادآوری برنامه نمانید و به نزدیک‌ترین مرکز صحی مراجعه کنید.",
        ],
    },
    {
        id: 9,
        title: "آمادگی برای شیردهی",
        category: "پس از ولادت",
        description:
            "نکاتی که بهتر است پیش از تولد طفل بدانید.",
        fromWeek: 32,
        toWeek: 42,
        readingTime: "۵ دقیقه",
        content: [
            "بهتر است مادر پیش از ولادت دربارهٔ آغاز شیردهی، گرفتن درست سینه توسط طفل و نشانه‌های گرسنگی نوزاد معلومات داشته باشد.",
            "در صورت امکان، تماس پوست با پوست و آغاز شیردهی در ساعت نخست پس از ولادت با کمک کارمند صحی توصیه می‌شود.",
            "اگر مادر در شیردهی مشکل دارد، از قابله یا کارمند آموزش‌دیدهٔ شیردهی کمک بگیرد.",
        ],
    },
];

/* -----------------------------------------
   UI helpers
----------------------------------------- */

function SectionHeading({
    icon: Icon,
    title,
    description,
}: {
    icon: typeof Baby;
    title: string;
    description: string;
}) {
    return (
        <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F0ECF5] text-[#62527A]">
                <Icon size={21} />
            </div>

            <div>
                <h2 className="text-lg font-bold text-[#302B36]">
                    {title}
                </h2>

                <p className="mt-1 text-sm leading-6 text-[#88818E]">
                    {description}
                </p>
            </div>
        </div>
    );
}

function Modal({
    title,
    onClose,
    children,
}: {
    title: string;
    onClose: () => void;
    children: ReactNode;
}) {
    useEffect(() => {
        function handleKey(event: KeyboardEvent) {
            if (event.key === "Escape") onClose();
        }

        document.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#211B29]/65 p-3 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className="max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-[26px] bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#EEEAF0] px-5 py-4">
                    <h2 className="font-bold text-[#302B36]">
                        {title}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن پنجره"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F7F4FA] text-[#62527A] hover:bg-[#EEE8F4]"
                    >
                        <X size={19} />
                    </button>
                </div>

                <div className="max-h-[calc(90vh-70px)] overflow-y-auto p-5 sm:p-7">
                    {children}
                </div>
            </div>
        </div>
    );
}

/* -----------------------------------------
   Main page
----------------------------------------- */

export default function PregnancyCarePage() {
    const [dueDate, setDueDate] = useState("");
    const [profileLoaded, setProfileLoaded] = useState(false);

    const [history, setHistory] = useState<PregnancyHistory>(
        DEFAULT_HISTORY
    );

    const [historyLoaded, setHistoryLoaded] = useState(false);
    const [historySaved, setHistorySaved] = useState(false);

    const [activeArticle, setActiveArticle] = useState<Article | null>(
        null
    );

    const [activeTab, setActiveTab] = useState<Tab>("all");

    /* Load due date from dashboard */

    useEffect(() => {
        function loadDashboardProfile() {
            try {
                const saved = localStorage.getItem(PROFILE_KEY);

                if (!saved) {
                    setDueDate("");
                    return;
                }

                const parsed = JSON.parse(saved);

                setDueDate(
                    typeof parsed.pregnancyDueDate === "string"
                        ? parsed.pregnancyDueDate
                        : ""
                );
            } catch (error) {
                console.error(
                    "MADAR pregnancy profile error:",
                    error
                );

                setDueDate("");
            } finally {
                setProfileLoaded(true);
            }
        }

        loadDashboardProfile();

        window.addEventListener(
            "madar-health-profile-updated",
            loadDashboardProfile
        );

        window.addEventListener(
            "storage",
            loadDashboardProfile
        );

        return () => {
            window.removeEventListener(
                "madar-health-profile-updated",
                loadDashboardProfile
            );

            window.removeEventListener(
                "storage",
                loadDashboardProfile
            );
        };
    }, []);

    /* Load pregnancy history */

    useEffect(() => {
        try {
            const saved = localStorage.getItem(HISTORY_KEY);

            if (saved) {
                const parsed = JSON.parse(saved);

                setHistory({
                    ...DEFAULT_HISTORY,
                    ...parsed,
                });
            }
        } catch (error) {
            console.error(
                "MADAR pregnancy history error:",
                error
            );
        } finally {
            setHistoryLoaded(true);
        }
    }, []);

    function updateHistory<K extends keyof PregnancyHistory>(
        field: K,
        value: PregnancyHistory[K]
    ) {
        setHistory((previous) => ({
            ...previous,
            [field]: value,
        }));

        setHistorySaved(false);
    }

    function saveHistory() {
        try {
            localStorage.setItem(
                HISTORY_KEY,
                JSON.stringify(history)
            );

            setHistorySaved(true);
        } catch (error) {
            console.error(
                "Could not save pregnancy history:",
                error
            );
            setHistorySaved(false);
        }
    }

    const pregnancyInfo = useMemo(
        () => getPregnancyInfo(dueDate),
        [dueDate]
    );

    const currentWeek = pregnancyInfo?.currentWeek || 0;

    const relevantCheckups = useMemo(
        () =>
            currentWeek
                ? getRelevantCheckups(currentWeek)
                : [],
        [currentWeek]
    );

    const recommendedArticles = useMemo(() => {
        if (!currentWeek) {
            return ARTICLES.filter(
                (item) =>
                    item.fromWeek === 1 ||
                    item.toWeek === 42
            );
        }

        return ARTICLES.filter(
            (item) =>
                currentWeek >= item.fromWeek &&
                currentWeek <= item.toWeek
        );
    }, [currentWeek]);

    const nextCheckup = CHECKUPS.find(
        (item) => item.week > currentWeek
    );

    if (!profileLoaded || !historyLoaded) {
        return (
            <main
                dir="rtl"
                className="flex min-h-[60vh] items-center justify-center bg-[#FBF9F6]"
            >
                <div className="text-center">
                    <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-[#E8E1EF] border-t-[#62527A]" />

                    <p className="text-sm text-[#88818E]">
                        در حال دریافت معلومات بارداری...
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main
            dir="rtl"
            className="min-h-screen bg-[#FBF9F6] pb-16"
        >
            <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">

                {/* Header */}

                <section className="relative mb-8 overflow-hidden rounded-[28px] bg-[#62527A] p-6 text-white sm:p-8">
                    <div className="pointer-events-none absolute -left-12 -top-16 h-56 w-56 rounded-full bg-white/5" />

                    <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-white/5" />

                    <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div>
                            <div className="mb-3 flex items-center gap-2 text-sm text-white/75">
                                <HeartPulse size={17} />
                                مراقبت اختصاصی دوران بارداری
                            </div>

                            <h1 className="text-2xl font-bold sm:text-3xl">
                                همراه شما در مسیر مادر شدن
                            </h1>

                            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">
                                معاینات، رشد جنین، تاریخ احتمالی ولادت و آموزش‌های مورد نیازتان را مطابق هفتهٔ حمل پیگیری کنید.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                                <CalendarHeart size={25} />
                            </div>

                            <div>
                                <p className="text-xs text-white/70">
                                    تاریخ احتمالی ولادت
                                </p>

                                <p className="mt-1 font-bold">
                                    {pregnancyInfo
                                        ? formatDate(pregnancyInfo.dueDate)
                                        : "در داشبورد ثبت نشده"}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* No due date */}

                {!dueDate && (
                    <section className="mb-8 flex items-start gap-3 rounded-2xl border border-[#E9DDBF] bg-[#FFF9E9] p-5">
                        <Info
                            className="mt-1 shrink-0 text-[#9B7B36]"
                            size={21}
                        />

                        <div>
                            <h2 className="font-bold text-[#6F5728]">
                                تاریخ ولادت در داشبورد ثبت نشده است
                            </h2>

                            <p className="mt-2 text-sm leading-7 text-[#88764F]">
                                برای نمایش هفتهٔ حمل و پیشنهاد معاینات، ابتدا در داشبورد وضعیت «باردار هستم» را انتخاب کرده و تاریخ اولین روز آخرین قاعدگی را ثبت کنید.
                            </p>

                            <a
                                href="/dashboard"
                                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#62527A]"
                            >
                                رفتن به داشبورد
                                <ChevronLeft size={16} />
                            </a>
                        </div>
                    </section>
                )}

                {dueDate && !pregnancyInfo && (
                    <section className="mb-8 flex items-start gap-3 rounded-2xl border border-[#F0D9D9] bg-[#FFF3F3] p-5">
                        <AlertCircle
                            className="mt-1 shrink-0 text-[#B65E67]"
                            size={21}
                        />

                        <div>
                            <h2 className="font-bold text-[#8D414B]">
                                تاریخ ثبت‌شده نیاز به بررسی دارد
                            </h2>

                            <p className="mt-2 text-sm leading-7 text-[#94656B]">
                                تاریخ احتمالی ولادت در داشبورد با محدودهٔ محاسبهٔ این صفحه سازگار نیست. لطفاً تاریخ آخرین قاعدگی را در داشبورد بررسی کنید.
                            </p>
                        </div>
                    </section>
                )}

                {/* Pregnancy summary */}

                {pregnancyInfo && (
                    <>
                        <section className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

                            <div className="rounded-2xl border border-[#EEEAF0] bg-white p-5">
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A]">
                                    <Baby size={21} />
                                </div>

                                <p className="text-sm text-[#88818E]">
                                    هفتهٔ فعلی حمل
                                </p>

                                <p className="mt-2 text-2xl font-bold text-[#302B36]">
                                    {faNumber(currentWeek)}
                                </p>

                                <p className="mt-1 text-xs text-[#99929E]">
                                    {faNumber(pregnancyInfo.days)} روز از هفته سپری شده
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#EEEAF0] bg-white p-5">
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8EDF1] text-[#A16C82]">
                                    <CalendarHeart size={21} />
                                </div>

                                <p className="text-sm text-[#88818E]">
                                    روزهای باقی‌مانده
                                </p>

                                <p className="mt-2 text-2xl font-bold text-[#302B36]">
                                    {pregnancyInfo.remainingDays >= 0
                                        ? faNumber(pregnancyInfo.remainingDays)
                                        : "گذشته"}
                                </p>

                                <p className="mt-1 text-xs text-[#99929E]">
                                    تا تاریخ احتمالی ولادت
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#EEEAF0] bg-white p-5">
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF3EE] text-[#668873]">
                                    <Activity size={21} />
                                </div>

                                <p className="text-sm text-[#88818E]">
                                    مرحلهٔ بارداری
                                </p>

                                <p className="mt-2 text-xl font-bold text-[#302B36]">
                                    {currentWeek <= 13
                                        ? "سه‌ماههٔ اول"
                                        : currentWeek <= 27
                                            ? "سه‌ماههٔ دوم"
                                            : "سه‌ماههٔ سوم"}
                                </p>

                                <p className="mt-1 text-xs text-[#99929E]">
                                    بر اساس هفتهٔ حمل
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#EEEAF0] bg-white p-5">
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6F0E5] text-[#8A7048]">
                                    <CalendarDays size={21} />
                                </div>

                                <p className="text-sm text-[#88818E]">
                                    تاریخ احتمالی ولادت
                                </p>

                                <p className="mt-2 text-base font-bold text-[#302B36]">
                                    {formatDate(pregnancyInfo.dueDate)}
                                </p>

                                <p className="mt-1 text-xs text-[#99929E]">
                                    گرفته‌شده از داشبورد شما
                                </p>
                            </div>
                        </section>

                        {/* Progress */}

                        <section className="mb-8 rounded-[26px] border border-[#EEEAF0] bg-white p-5 sm:p-7">
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <div>
                                    <h2 className="font-bold text-[#302B36]">
                                        پیشرفت بارداری
                                    </h2>

                                    <p className="mt-1 text-xs text-[#99929E]">
                                        نمایش تقریبی مدت سپری‌شده تا هفتهٔ چهلم
                                    </p>
                                </div>

                                <span className="font-bold text-[#62527A]">
                                    {faNumber(
                                        Math.round(pregnancyInfo.progress)
                                    )}٪
                                </span>
                            </div>

                            <div className="h-3 overflow-hidden rounded-full bg-[#F0ECF5]">
                                <div
                                    className="h-full rounded-full bg-[#62527A] transition-all"
                                    style={{
                                        width: `${pregnancyInfo.progress}%`,
                                    }}
                                />
                            </div>

                            <div className="mt-3 flex justify-between text-xs text-[#99929E]">
                                <span>آغاز بارداری</span>
                                <span>هفتهٔ چهلم</span>
                            </div>
                        </section>
                    </>
                )}

                {/* Pregnancy history */}

                <section className="mb-8 rounded-[26px] border border-[#EEEAF0] bg-white p-5 shadow-sm sm:p-7">
                    <SectionHeading
                        icon={Heart}
                        title="تاریخچهٔ بارداری و ولادت مادر"
                        description="این معلومات کمک می‌کند مراقبت‌ها با سابقهٔ بارداری شما هماهنگ‌تر شود."
                    />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                آیا این طفل اول شما است؟
                            </label>

                            <select
                                value={history.firstChild}
                                onChange={(e) =>
                                    updateHistory("firstChild", e.target.value)
                                }
                                className="w-full rounded-xl border border-[#E8E2EB] bg-[#FBF9F6] px-4 py-3 text-sm outline-none focus:border-[#AFA0C8]"
                            >
                                <option value="">انتخاب کنید</option>
                                <option value="yes">
                                    بلی، طفل اول من است
                                </option>
                                <option value="no">
                                    نخیر، قبلاً طفل داشته‌ام
                                </option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                تعداد بارداری‌های قبلی
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="20"
                                value={history.previousPregnancies}
                                onChange={(e) =>
                                    updateHistory(
                                        "previousPregnancies",
                                        Math.min(
                                            20,
                                            Math.max(0, Number(e.target.value))
                                        )
                                    )
                                }
                                className="w-full rounded-xl border border-[#E8E2EB] bg-[#FBF9F6] px-4 py-3 text-sm outline-none focus:border-[#AFA0C8]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                تعداد ولادت‌های قبلی
                            </label>

                            <input
                                type="number"
                                min="0"
                                max="20"
                                value={history.previousBirths}
                                onChange={(e) =>
                                    updateHistory(
                                        "previousBirths",
                                        Math.min(
                                            20,
                                            Math.max(0, Number(e.target.value))
                                        )
                                    )
                                }
                                className="w-full rounded-xl border border-[#E8E2EB] bg-[#FBF9F6] px-4 py-3 text-sm outline-none focus:border-[#AFA0C8]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                آیا قبلاً ولادت سزارین داشته‌اید؟
                            </label>

                            <select
                                value={history.previousCesarean}
                                onChange={(e) =>
                                    updateHistory(
                                        "previousCesarean",
                                        e.target.value
                                    )
                                }
                                className="w-full rounded-xl border border-[#E8E2EB] bg-[#FBF9F6] px-4 py-3 text-sm outline-none focus:border-[#AFA0C8]"
                            >
                                <option value="">انتخاب کنید</option>
                                <option value="yes">بلی</option>
                                <option value="no">نخیر</option>
                                <option value="unknown">
                                    به یاد ندارم / مطمئن نیستم
                                </option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                آیا در بارداری یا ولادت قبلی مشکل صحی داشته‌اید؟
                            </label>

                            <textarea
                                rows={3}
                                value={history.previousComplications}
                                onChange={(e) =>
                                    updateHistory(
                                        "previousComplications",
                                        e.target.value
                                    )
                                }
                                placeholder="مثلاً فشار خون بلند، خون‌ریزی، ولادت زودرس یا مشکل دیگر..."
                                className="w-full resize-none rounded-xl border border-[#E8E2EB] bg-[#FBF9F6] px-4 py-3 text-sm leading-6 outline-none focus:border-[#AFA0C8]"
                            />
                        </div>

                        <div className="sm:col-span-2 lg:col-span-3">
                            <label className="mb-2 block text-sm font-semibold text-[#302B36]">
                                معلومات تکمیلی
                            </label>

                            <textarea
                                rows={2}
                                value={history.additionalNotes}
                                onChange={(e) =>
                                    updateHistory(
                                        "additionalNotes",
                                        e.target.value
                                    )
                                }
                                placeholder="هر معلومات دیگری که می‌خواهید ثبت کنید..."
                                className="w-full resize-none rounded-xl border border-[#E8E2EB] bg-[#FBF9F6] px-4 py-3 text-sm leading-6 outline-none focus:border-[#AFA0C8]"
                            />
                        </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={saveHistory}
                            className="flex items-center gap-2 rounded-xl bg-[#62527A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#514266]"
                        >
                            <CheckCircle2 size={17} />
                            ذخیرهٔ تاریخچه
                        </button>

                        {historySaved && (
                            <span className="flex items-center gap-1 text-sm text-[#668873]">
                                <CheckCircle2 size={16} />
                                معلومات ذخیره شد
                            </span>
                        )}
                    </div>

                    <div className="mt-4 rounded-xl bg-[#F7F4FA] p-3 text-xs leading-6 text-[#756A83]">
                        این معلومات در مرورگر فعلی ذخیره می‌شود. در این نسخه هنوز به حساب کاربری یا دیتابیس Supabase انتقال داده نمی‌شود.
                    </div>
                </section>

                {/* Current week checkups */}

                <section className="mb-8">
                    <SectionHeading
                        icon={Stethoscope}
                        title="معاینات مربوط به هفتهٔ حمل شما"
                        description="معاینات بر اساس زمان‌بندی مراقبت بارداری نمایش داده می‌شوند؛ همهٔ آزمایش‌ها برای تمام مادران یکسان نیستند."
                    />

                    {!pregnancyInfo ? (
                        <div className="rounded-2xl border border-dashed border-[#CFC4DA] bg-white p-7 text-center">
                            <CalendarDays
                                className="mx-auto text-[#AFA0C8]"
                                size={28}
                            />

                            <p className="mt-3 text-sm text-[#88818E]">
                                پس از ثبت تاریخ احتمالی ولادت در داشبورد، معاینات مربوط به هفتهٔ حمل شما اینجا نمایش داده می‌شود.
                            </p>
                        </div>
                    ) : relevantCheckups.length > 0 ? (
                        <div className="space-y-4">
                            {relevantCheckups.map((item) => {
                                const isCurrent =
                                    item.week === currentWeek;

                                return (
                                    <article
                                        key={item.week}
                                        className={`rounded-[24px] border bg-white p-5 sm:p-6 ${isCurrent
                                                ? "border-[#AFA0C8] shadow-sm"
                                                : "border-[#EEEAF0]"
                                            }`}
                                    >
                                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                                            <div className="flex items-start gap-3">
                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A]">
                                                    <Stethoscope size={21} />
                                                </div>

                                                <div>
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <h3 className="font-bold text-[#302B36]">
                                                            {item.title}
                                                        </h3>

                                                        {isCurrent && (
                                                            <span className="rounded-full bg-[#EDF3EE] px-3 py-1 text-[11px] font-semibold text-[#668873]">
                                                                هفتهٔ فعلی شما
                                                            </span>
                                                        )}
                                                    </div>

                                                    <p className="mt-2 text-sm leading-6 text-[#88818E]">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>

                                            <span className="w-fit rounded-xl bg-[#F7F4FA] px-3 py-2 text-xs font-semibold text-[#62527A]">
                                                هفتهٔ {faNumber(item.week)}
                                            </span>
                                        </div>

                                        <div className="mt-5">
                                            <p className="mb-3 text-sm font-bold text-[#302B36]">
                                                موارد قابل بررسی
                                            </p>

                                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                                {item.tests.map((test) => (
                                                    <div
                                                        key={test}
                                                        className="flex items-start gap-2 rounded-xl bg-[#FBF9F6] p-3"
                                                    >
                                                        <CheckCircle2
                                                            className="mt-0.5 shrink-0 text-[#668873]"
                                                            size={16}
                                                        />

                                                        <span className="text-xs leading-6 text-[#625B68]">
                                                            {test}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {item.note && (
                                            <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#FFF9E9] p-3 text-xs leading-6 text-[#806B3D]">
                                                <Info
                                                    className="mt-1 shrink-0"
                                                    size={16}
                                                />
                                                {item.note}
                                            </div>
                                        )}
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-[#EEEAF0] bg-white p-5 text-sm leading-7 text-[#88818E]">
                            برای هفتهٔ فعلی شما معاینهٔ ویژه‌ای در این فهرست ثبت نشده است. در هر مراجعهٔ بارداری، فشار خون، وضعیت عمومی مادر و رشد جنین مطابق نظر کارمند صحی بررسی می‌شود.
                        </div>
                    )}

                    {pregnancyInfo && nextCheckup && (
                        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#DDE9DF] bg-[#EDF3EE] p-4">
                            <CalendarDays
                                className="mt-1 shrink-0 text-[#668873]"
                                size={20}
                            />

                            <div>
                                <h3 className="font-bold text-[#486B53]">
                                    معاینهٔ بعدی در برنامه
                                </h3>

                                <p className="mt-1 text-sm leading-6 text-[#668873]">
                                    هفتهٔ {faNumber(nextCheckup.week)}:{" "}
                                    {nextCheckup.title}
                                </p>
                            </div>
                        </div>
                    )}
                </section>

                {/* Articles and online videos */}

                <section className="mb-8">
                    <SectionHeading
                        icon={BookOpen}
                        title="آموزش‌های ویژهٔ هفتهٔ شما"
                        description="مقالات و ویدیوهایی که مطابق مرحلهٔ فعلی بارداری پیشنهاد شده‌اند."
                    />

                    {/* Tabs */}

                    <div className="mb-5 flex flex-wrap gap-2">
                        {[
                            { id: "all", label: "همه" },
                            { id: "articles", label: "مقالات" },
                            { id: "videos", label: "ویدیوها" },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() =>
                                    setActiveTab(tab.id as Tab)
                                }
                                className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${activeTab === tab.id
                                        ? "bg-[#62527A] text-white"
                                        : "border border-[#E8E2EB] bg-white text-[#62527A] hover:bg-[#F7F4FA]"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Articles */}

                    {(activeTab === "all" ||
                        activeTab === "articles") && (
                            <div className="mb-8">
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="font-bold text-[#302B36]">
                                        مقالات پیشنهادی
                                    </h3>

                                    <span className="text-xs text-[#99929E]">
                                        {faNumber(
                                            recommendedArticles.length
                                        )} مقاله
                                    </span>
                                </div>

                                {recommendedArticles.length > 0 ? (
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                        {recommendedArticles.map((article) => (
                                            <button
                                                type="button"
                                                key={article.id}
                                                onClick={() =>
                                                    setActiveArticle(article)
                                                }
                                                className="group rounded-[22px] border border-[#EEEAF0] bg-white p-5 text-right transition hover:-translate-y-1 hover:border-[#CFC4DA] hover:shadow-md"
                                            >
                                                <div className="mb-4 flex items-center justify-between">
                                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A]">
                                                        <FileText size={21} />
                                                    </div>

                                                    <span className="rounded-full bg-[#F7F4FA] px-3 py-1 text-[11px] text-[#756A83]">
                                                        {article.category}
                                                    </span>
                                                </div>

                                                <h4 className="font-bold leading-7 text-[#302B36] group-hover:text-[#62527A]">
                                                    {article.title}
                                                </h4>

                                                <p className="mt-2 min-h-[48px] text-xs leading-6 text-[#88818E]">
                                                    {article.description}
                                                </p>

                                                <div className="mt-4 flex items-center justify-between border-t border-[#F0ECF2] pt-3">
                                                    <span className="flex items-center gap-1 text-[11px] text-[#99929E]">
                                                        <Clock3 size={13} />
                                                        {article.readingTime}
                                                    </span>

                                                    <span className="flex items-center gap-1 text-xs font-bold text-[#62527A]">
                                                        مطالعه
                                                        <ChevronLeft size={15} />
                                                    </span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="rounded-2xl border border-dashed border-[#CFC4DA] bg-white p-7 text-center text-sm text-[#88818E]">
                                        برای هفتهٔ فعلی شما مقالهٔ ویژه‌ای ثبت نشده است.
                                    </div>
                                )}
                            </div>
                        )}

                    {/* Online video library */}

                    {(activeTab === "all" ||
                        activeTab === "videos") && (
                            <div>
                                <div className="mb-4 flex items-center justify-between gap-3">
                                    <div>
                                        <h3 className="font-bold text-[#302B36]">
                                            ویدیوهای آموزشی آنلاین
                                        </h3>

                                        <p className="mt-1 text-xs text-[#99929E]">
                                            ویدیوهای آموزشی برای آشنایی با مراقبت‌های دوران بارداری
                                        </p>
                                    </div>

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0ECF5] text-[#62527A]">
                                        <PlayCircle size={21} />
                                    </div>
                                </div>

                                <PregnancyVideoLibrary
                                    gestationalWeek={currentWeek || 1}
                                />
                            </div>
                        )}
                </section>

                {/* Warning signs */}

                <section className="mb-8 rounded-[24px] border border-[#F0D9D9] bg-[#FFF7F6] p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#B65E67]">
                            <AlertCircle size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-[#8D414B]">
                                نشانه‌هایی که نیاز به مراجعهٔ فوری دارند
                            </h2>

                            <p className="mt-2 text-sm leading-7 text-[#94656B]">
                                خون‌ریزی، درد شدید شکم، سردردی شدید، تاری دید، تشنج، مشکل تنفس، تب شدید یا کاهش واضح حرکات جنین را نادیده نگیرید. در صورت بروز این علایم، منتظر نوبت معاینه نمانید و فوراً به مرکز صحی مراجعه کنید.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Medical note */}

                <section className="rounded-2xl border border-[#EEEAF0] bg-white p-5">
                    <div className="flex items-start gap-3">
                        <ShieldCheck
                            className="mt-1 shrink-0 text-[#668873]"
                            size={21}
                        />

                        <div>
                            <h3 className="font-bold text-[#302B36]">
                                یادآوری دربارهٔ معاینات
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-[#88818E]">
                                زمان‌بندی این صفحه بر اساس راهنمای عمومی مراقبت بارداری تنظیم شده است. نیاز به آزمایش‌ها ممکن است با توجه به وضعیت مادر، سابقهٔ صحی و امکانات مرکز صحی تغییر کند. این معلومات جایگزین معاینه و مشورهٔ داکتر یا قابله نیست.
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            {/* Article modal */}

            {activeArticle && (
                <Modal
                    title="مطالعهٔ مقاله"
                    onClose={() => setActiveArticle(null)}
                >
                    <div className="mb-5">
                        <span className="rounded-full bg-[#F0ECF5] px-3 py-1.5 text-xs font-semibold text-[#62527A]">
                            {activeArticle.category}
                        </span>

                        <h1 className="mt-4 text-xl font-bold leading-9 text-[#302B36]">
                            {activeArticle.title}
                        </h1>

                        <p className="mt-2 text-sm leading-7 text-[#88818E]">
                            {activeArticle.description}
                        </p>

                        <p className="mt-3 flex items-center gap-2 text-xs text-[#99929E]">
                            <Clock3 size={14} />
                            زمان مطالعه: {activeArticle.readingTime}
                        </p>
                    </div>

                    <div className="space-y-4 border-t border-[#EEEAF0] pt-5">
                        {activeArticle.content.map(
                            (paragraph, index) => (
                                <p
                                    key={index}
                                    className="text-sm leading-8 text-[#625B68]"
                                >
                                    {paragraph}
                                </p>
                            )
                        )}
                    </div>

                    <div className="mt-6 rounded-xl bg-[#F7F4FA] p-4 text-xs leading-6 text-[#756A83]">
                        این مقاله برای آگاهی عمومی تهیه شده است. برای تصمیم‌گیری دربارهٔ وضعیت صحی خود با داکتر یا قابله مشوره کنید.
                    </div>
                </Modal>
            )}
        </main>
    );
}
