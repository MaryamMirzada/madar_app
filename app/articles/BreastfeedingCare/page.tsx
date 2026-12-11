"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Baby,
    Heart,
    HeartHandshake,
    Milk,
    Play,
    X,
    ChevronDown,
    ChevronUp,
    CheckCircle2,
    AlertTriangle,
    Clock3,
    Droplets,
    ShieldCheck,
    BookOpen,
    Stethoscope,
    Moon,
    Sun,
    HandHeart,
    ArrowLeft,
    Sparkles,
    Activity,
    Thermometer,
    CalendarDays,
} from "lucide-react";

const topics = [
    {
        id: "first-feed",
        number: "۰۱",
        category: "آغاز شیردهی",
        title: "نخستین شیردهی پس از تولد",
        subtitle: "چرا ساعت اول تولد اهمیت دارد؟",
        icon: Baby,
        color: "bg-[#F1EAF8] text-[#62527A]",
        content: [
            {
                heading: "شیردهی در ساعت اول تولد",
                text: "اگر مادر و نوزاد هر دو وضعیت صحی خوبی داشته باشند، بهتر است نوزاد در جریان ساعت اول پس از تولد در تماس مستقیم پوست با پوست مادر قرار بگیرد و شیردهی آغاز شود. این تماس به آرامش نوزاد، تنظیم حرارت بدن و شروع بهتر شیردهی کمک می‌کند.",
            },
            {
                heading: "اگر زایمان به شکل سزارین باشد",
                text: "پس از سزارین نیز در صورتی که وضعیت مادر و نوزاد اجازه بدهد، می‌توان شیردهی را هرچه زودتر آغاز کرد. از قابله یا کارمند صحی بخواهید در گرفتن نوزاد و پیدا کردن وضعیت مناسب به شما کمک کند.",
            },
            {
                heading: "آغوز یا نخستین شیر مادر",
                text: "شیر زردرنگ و غلیظ روزهای اول را آغوز می‌گویند. مقدار آن کم است، اما مواد غذایی و دفاعی مهمی دارد و برای معده کوچک نوزاد مناسب است. آغوز را دور نریزید و به نوزاد بدهید.",
            },
        ],
        tip: "در روزهای نخست، حتی اگر شیر به نظر کم باشد، آغوز برای نوزاد بسیار ارزشمند است.",
    },
    {
        id: "benefits",
        number: "۰۲",
        category: "فواید شیردهی",
        title: "فواید شیر مادر برای نوزاد و مادر",
        subtitle: "تغذیه، رشد و محافظت",
        icon: Heart,
        color: "bg-[#FCEEF0] text-[#B66D7D]",
        content: [
            {
                heading: "فواید برای نوزاد",
                text: "شیر مادر مواد غذایی مورد نیاز نوزاد را در ماه‌های نخست فراهم می‌کند، به رشد و تکامل سالم کمک می‌کند و دارای مواد دفاعی است که در برابر برخی عفونت‌ها، به‌ویژه اسهالات و عفونت‌های تنفسی، از نوزاد محافظت می‌کنند.",
            },
            {
                heading: "فواید برای مادر",
                text: "شیردهی به جمع‌شدن رحم پس از زایمان کمک می‌کند. همچنان با کاهش خطر برخی بیماری‌ها، از جمله سرطان پستان و تخمدان، ارتباط دارد. شیردهی می‌تواند رابطه عاطفی مادر و نوزاد را نیز تقویت کند.",
            },
            {
                heading: "فواید برای خانواده",
                text: "شیر مادر آماده، پاک و در دسترس است و نیاز به آماده‌سازی ندارد. در مقایسه با خرید شیر خشک، می‌تواند هزینه‌های خانواده را نیز کاهش دهد.",
            },
        ],
        tip: "شیردهی برای مادر و نوزاد مفید است؛ اما مادر به حمایت، استراحت و تغذیه مناسب نیز نیاز دارد.",
    },
    {
        id: "exclusive",
        number: "۰۳",
        category: "تغذیه نوزاد",
        title: "شیردهی انحصاری تا شش ماهگی",
        subtitle: "آیا نوزاد به آب یا غذای دیگر نیاز دارد؟",
        icon: Milk,
        color: "bg-[#EAF3EF] text-[#648D79]",
        content: [
            {
                heading: "شش ماه اول",
                text: "سازمان جهانی صحت توصیه می‌کند نوزاد در شش ماه نخست زندگی فقط با شیر مادر تغذیه شود. در این مدت به نوزاد آب، چای، آب قند، آب‌میوه یا غذای دیگر داده نشود؛ مگر این‌که داکتر به دلیل وضعیت صحی خاص، دستور دیگری بدهد.",
            },
            {
                heading: "پس از شش ماهگی",
                text: "از تکمیل شش ماهگی، غذاهای کمکی سالم و نرم را به تدریج آغاز کنید و در کنار آن شیردهی را ادامه دهید. غذا باید متناسب با سن نوزاد، پاک و تازه آماده شود.",
            },
            {
                heading: "تا چه زمانی شیردهی ادامه یابد؟",
                text: "سازمان جهانی صحت ادامه شیردهی را تا دو سالگی و پس از آن نیز، در کنار غذاهای کمکی مناسب، توصیه می‌کند؛ تا زمانی که مادر و کودک بخواهند.",
            },
        ],
        tip: "در شش ماه اول، حتی در هوای گرم نیز معمولاً نیازی به آب جداگانه نیست؛ شیر مادر آب مورد نیاز نوزاد را فراهم می‌کند.",
    },
    {
        id: "position",
        number: "۰۴",
        category: "روش شیردهی",
        title: "وضعیت درست مادر و نوزاد هنگام شیردهی",
        subtitle: "چگونه نوزاد را راحت در آغوش بگیریم؟",
        icon: HandHeart,
        color: "bg-[#F2EDF8] text-[#76628F]",
        content: [
            {
                heading: "وضعیت گهواره‌ای",
                text: "نوزاد را در امتداد بازوی همان طرف پستان قرار دهید. سر نوزاد در خم آرنج باشد و بدن او رو به بدن مادر قرار بگیرد. این وضعیت برای مادرانی که شیردهی را یاد گرفته‌اند، معمولاً راحت است.",
            },
            {
                heading: "وضعیت گهواره‌ای متقاطع",
                text: "نوزاد را با دست مخالف پستانی که می‌خواهید بدهید نگه دارید. این وضعیت به مادر کمک می‌کند سر و گردن نوزاد را بهتر هدایت کند و برای روزهای نخست آموزش شیردهی مفید است.",
            },
            {
                heading: "وضعیت زیر بغل",
                text: "بدن نوزاد را در کنار بدن مادر و زیر بازو قرار دهید؛ پاهای نوزاد به طرف پشت مادر باشد. این وضعیت ممکن است پس از سزارین یا برای مادرانی که دوقلو دارند، راحت‌تر باشد.",
            },
            {
                heading: "وضعیت خوابیده به پهلو",
                text: "مادر و نوزاد به پهلو و رو به یکدیگر قرار بگیرند. بدن نوزاد نزدیک بدن مادر باشد. اگر مادر خواب‌آلود است یا احتمال خواب‌رفتن وجود دارد، پس از پایان شیردهی نوزاد را به پشت، در جای خواب جداگانه و امن بگذارید.",
            },
            {
                heading: "نکته‌های مهم",
                text: "سر، شانه‌ها و بدن نوزاد باید در یک راستا باشد. شکم نوزاد رو به بدن مادر قرار بگیرد و سر او برای رسیدن به پستان مجبور به چرخیدن نباشد. بدن نوزاد را خوب حمایت کنید.",
            },
        ],
        tip: "بهترین وضعیت، وضعیتی است که نوزاد بتواند خوب پستان را بگیرد و مادر نیز احساس راحتی کند.",
    },
    {
        id: "latch",
        number: "۰۵",
        category: "روش شیردهی",
        title: "گرفتن درست پستان توسط نوزاد",
        subtitle: "نشانه‌های گرفتن درست پستان چیست؟",
        icon: CheckCircle2,
        color: "bg-[#EAF3EF] text-[#648D79]",
        content: [
            {
                heading: "چگونه نوزاد را به پستان نزدیک کنیم؟",
                text: "نوزاد را نزدیک بدن خود بگیرید. بینی او را در برابر نوک پستان قرار دهید و با تماس آرام نوک پستان با لب بالایی، منتظر شوید تا دهانش کاملاً باز شود. سپس نوزاد را به طرف پستان نزدیک کنید؛ نه این‌که پستان را به زور داخل دهان او ببرید.",
            },
            {
                heading: "نشانه‌های گرفتن درست",
                text: "دهان نوزاد کاملاً باز است، لب پایین به بیرون برگشته، چانه به پستان نزدیک یا چسبیده است و بخش بیشتری از هاله تیره پستان در بالای دهان نوزاد دیده می‌شود. مکیدن باید عمیق و منظم باشد.",
            },
            {
                heading: "نشانه‌های انتقال شیر",
                text: "ممکن است حرکت آرام فک و بلعیدن شیر را ببینید یا صدای بلعیدن را بشنوید. پس از شیردهی، نوزاد معمولاً آرام‌تر می‌شود و پستان نیز نرم‌تر احساس می‌گردد.",
            },
            {
                heading: "اگر گرفتن پستان دردناک باشد",
                text: "درد شدید یا دوامدار هنگام شیردهی طبیعی نیست. انگشت پاک خود را به آرامی در گوشه دهان نوزاد بگذارید تا مکیدن قطع شود؛ سپس دوباره وضعیت و گرفتن پستان را تنظیم کنید. اگر درد ادامه داشت، از قابله یا مشاور شیردهی کمک بگیرید.",
            },
        ],
        tip: "اگر نوک پستان پس از هر بار شیردهی زخم می‌شود، گرفتن پستان و وضعیت نوزاد باید بررسی شود.",
    },
    {
        id: "frequency",
        number: "۰۶",
        category: "تغذیه نوزاد",
        title: "چند بار و چه مدت شیردهی کنیم؟",
        subtitle: "بر اساس نیاز نوزاد، نه ساعت ثابت",
        icon: Clock3,
        color: "bg-[#FDF2E8] text-[#B47C4C]",
        content: [
            {
                heading: "شیردهی بر اساس خواست نوزاد",
                text: "نوزاد را هر زمان که نشانه‌های گرسنگی نشان می‌دهد، شیر بدهید؛ در روز و شب. برای همه نوزادان یک برنامه زمانی ثابت مناسب نیست. در هفته‌های نخست، بسیاری از نوزادان حدود ۸ تا ۱۲ بار در شبانه‌روز شیر می‌خواهند؛ بعضی وقت‌ها دفعات بیشتر نیز طبیعی است.",
            },
            {
                heading: "نشانه‌های گرسنگی",
                text: "چرخاندن سر به طرف پستان، باز و بسته کردن دهان، بیرون آوردن زبان، مکیدن دست و بی‌قراری از نشانه‌های گرسنگی‌اند. گریه معمولاً نشانه دیرتر گرسنگی است.",
            },
            {
                heading: "مدت هر بار شیردهی",
                text: "مدت شیردهی برای همه نوزادان یکسان نیست. اجازه دهید نوزاد تا زمانی که فعالانه شیر می‌مکد، تغذیه کند. سپس در صورت تمایل، پستان دیگر را نیز پیشنهاد کنید. نوزاد را مجبور به ادامه شیردهی نکنید.",
            },
            {
                heading: "شیردهی در شب",
                text: "شیردهی در شب نیز مهم است و به ادامه تولید شیر کمک می‌کند. اگر نوزاد بسیار خواب‌آلود است، خوب شیر نمی‌خورد یا وزن نمی‌گیرد، با کارمند صحی درباره نیاز به بیدارکردن و برنامه شیردهی مشوره کنید.",
            },
        ],
        tip: "به نشانه‌های گرسنگی نوزاد توجه کنید؛ منتظر گریه شدید او نمانید.",
    },
    {
        id: "milk-supply",
        number: "۰۷",
        category: "تولید شیر",
        title: "چگونه شیر مادر بیشتر و بهتر تولید می‌شود؟",
        subtitle: "رابطه مکیدن نوزاد و تولید شیر",
        icon: Droplets,
        color: "bg-[#EAF1F8] text-[#6685A5]",
        content: [
            {
                heading: "اصل مهم تولید شیر",
                text: "هرچه نوزاد به شکل مؤثر و مکرر شیر بمکد و شیر از پستان خارج شود، بدن مادر پیام بیشتری برای تولید شیر دریافت می‌کند. شیردهی منظم و گرفتن درست پستان از مهم‌ترین راه‌های حمایت از تولید شیر است.",
            },
            {
                heading: "آیا کم بودن احساس پُری پستان یعنی شیر کم است؟",
                text: "خیر. پس از گذشت چند هفته، پستان ممکن است نرم‌تر شود؛ این موضوع به تنهایی نشانه کمبود شیر نیست. تعداد پوشک‌های تر، وضعیت عمومی نوزاد و روند افزایش وزن او معیارهای مهم‌تری هستند.",
            },
            {
                heading: "تغذیه و آب مادر",
                text: "مادر باید غذای متنوع و کافی بخورد و مطابق تشنگی خود آب و مایعات بنوشد. خوردن یک غذای خاص یا نوشیدن مقدار بسیار زیاد آب، به تنهایی تضمین نمی‌کند که شیر بیشتر شود.",
            },
            {
                heading: "اگر فکر می‌کنید شیر کافی نیست",
                text: "دفعات شیردهی، وضعیت گرفتن پستان و بلعیدن شیر را بررسی کنید. از قابله، داکتر یا مشاور شیردهی بخواهید نوزاد را معاینه و وزن او را بررسی کند. بدون مشوره، شیردهی را قطع نکنید یا به نوزاد آب و غذای دیگر ندهید.",
            },
        ],
        tip: "برای افزایش تولید شیر، نخست باید مطمئن شوید نوزاد پستان را درست می‌گیرد و شیر را مؤثر می‌مکد.",
    },
    {
        id: "express",
        number: "۰۸",
        category: "تولید شیر",
        title: "دوشیدن شیر با دست و نگهداری آن",
        subtitle: "وقتی مادر از نوزاد دور است",
        icon: Milk,
        color: "bg-[#F2EDF8] text-[#76628F]",
        content: [
            {
                heading: "چه وقت شیر را بدوشیم؟",
                text: "اگر نوزاد نمی‌تواند مستقیم از پستان شیر بخورد، مادر باید مدتی از نوزاد دور باشد یا پستان بیش از حد پُر شده باشد، دوشیدن شیر می‌تواند کمک‌کننده باشد.",
            },
            {
                heading: "روش کلی دوشیدن با دست",
                text: "دست‌ها را با آب و صابون بشویید. ظرف پاک و دردار آماده کنید. انگشت شست را بالای هاله پستان و انگشت اشاره را پایین آن قرار دهید؛ کمی به طرف قفسه سینه فشار دهید و سپس به آرامی به هم نزدیک کنید. نوک پستان را نکشید. این حرکت را با ریتم آرام تکرار کنید و بخش‌های دیگر پستان را نیز به نوبت بدوشید.",
            },
            {
                heading: "نگهداری شیر دوشیده‌شده",
                text: "شیر را در ظرف پاک، دردار و مناسب نگهداری مواد غذایی ذخیره کنید. روی ظرف تاریخ و ساعت دوشیدن را بنویسید. برای مدت و شرایط دقیق نگهداری، از رهنمود مرکز صحی یا راهنمای معتبر استفاده کنید؛ زیرا گرمای محیط و نوع یخچال یا فریزر اهمیت دارد.",
            },
            {
                heading: "دادن شیر دوشیده‌شده",
                text: "برای نوزاد کوچک، روش دادن شیر باید با توجه به سن و توانایی او انتخاب شود. قابله یا کارمند صحی می‌تواند روش مناسب، مانند پیاله کوچک، را نشان دهد. شیر را در مایکروویف گرم نکنید و نوزاد را با بوتل در حالت خوابیده تنها نگذارید.",
            },
        ],
        tip: "ظرف شیر باید پاک و دردار باشد و تاریخ دوشیدن روی آن نوشته شود.",
    },
    {
        id: "problems",
        number: "۰۹",
        category: "مشکلات شیردهی",
        title: "مشکلات رایج هنگام شیردهی و راه‌های کمک",
        subtitle: "پُری پستان، زخم نوک پستان و التهاب",
        icon: Stethoscope,
        color: "bg-[#FCEEF0] text-[#B66D7D]",
        content: [
            {
                heading: "پُری و سفت‌شدن پستان",
                text: "وقتی پستان بیش از حد پُر و دردناک می‌شود، شیردهی مکرر و گرفتن درست پستان می‌تواند کمک کند. اگر نوزاد نمی‌تواند پستان را بگیرد، مقدار کمی شیر را با دست بدوشید تا ناحیه اطراف نوک پستان نرم شود. کمپرس سرد پس از شیردهی ممکن است ناراحتی را کاهش دهد.",
            },
            {
                heading: "زخم یا درد نوک پستان",
                text: "علت رایج درد، گرفتن سطحی پستان است. وضعیت نوزاد و گرفتن پستان را اصلاح کنید. از شستن مکرر نوک پستان با صابون یا مواد معطر خودداری کنید. اگر زخم، خون‌ریزی یا درد دوامدار وجود دارد، معاینه شوید.",
            },
            {
                heading: "گرفتگی مجرا یا توده دردناک",
                text: "در صورت احساس توده یا درد موضعی، شیردهی را مطابق توان و خواست نوزاد ادامه دهید و از فشار یا ماساژ شدید پستان خودداری کنید. کمپرس سرد می‌تواند به کاهش ناراحتی کمک کند. اگر تب یا بدترشدن درد رخ داد، به مرکز صحی مراجعه کنید.",
            },
            {
                heading: "التهاب پستان",
                text: "التهاب پستان ممکن است با درد، سرخی، گرمی و گاهی تب یا احساس مریضی همراه باشد. در چنین حالت با داکتر تماس بگیرید. درمان به موقع مهم است و نباید تنها با درمان‌های خانگی جایگزین شود.",
            },
            {
                heading: "احساس کمبود شیر",
                text: "گریه نوزاد همیشه به معنای کمبود شیر نیست. گرفتن نادرست پستان، خواب‌آلودگی، بیماری یا مشکلات دیگر ممکن است سبب تغذیه ناکافی شود. وزن و وضعیت نوزاد باید بررسی گردد.",
            },
        ],
        tip: "تب، سرخی و درد رو به افزایش پستان را جدی بگیرید و برای معاینه به مرکز صحی مراجعه کنید.",
    },
    {
        id: "enough",
        number: "۱۰",
        category: "تغذیه نوزاد",
        title: "از کجا بدانیم نوزاد شیر کافی می‌گیرد؟",
        subtitle: "نشانه‌های تغذیه مناسب",
        icon: Activity,
        color: "bg-[#EAF3EF] text-[#648D79]",
        content: [
            {
                heading: "پوشک‌های تر",
                text: "پس از روزهای نخست تولد، تعداد پوشک‌های تر افزایش می‌یابد. از حدود روز پنجم به بعد، داشتن دست‌کم شش پوشک یک‌بارمصرف تر در ۲۴ ساعت، یکی از نشانه‌های دریافت شیر کافی است.",
            },
            {
                heading: "مدفوع نوزاد",
                text: "مدفوع نوزاد در روزهای نخست از رنگ سیاه و سبز تیره به رنگ زردتر تغییر می‌کند. پس از شروع شیردهی مؤثر، مدفوع نوزادانی که فقط شیر مادر می‌خورند معمولاً نرم و زردرنگ است.",
            },
            {
                heading: "وزن‌گیری و رشد",
                text: "وزن نوزاد باید در معاینات منظم بررسی شود. وزن‌گیری مناسب و رشد مطابق نمودارهای رشد از نشانه‌های مهم دریافت شیر کافی است.",
            },
            {
                heading: "نشانه‌های دیگر",
                text: "شنیدن صدای بلعیدن، مکیدن منظم و آرام‌شدن نوزاد پس از تغذیه نیز می‌تواند نشانه‌های مفید باشد. هیچ‌یک از این نشانه‌ها به تنهایی جای معاینه و بررسی وزن را نمی‌گیرد.",
            },
        ],
        tip: "اگر نوزاد پوشک تر کم دارد، بسیار خواب‌آلود است یا خوب شیر نمی‌خورد، همان روز از کارمند صحی کمک بگیرید.",
    },
    {
        id: "mother-food",
        number: "۱۱",
        category: "مراقبت از مادر",
        title: "تغذیه و مراقبت از مادر شیرده",
        subtitle: "مادر نیز به مراقبت و حمایت نیاز دارد",
        icon: HeartHandshake,
        color: "bg-[#FDF2E8] text-[#B47C4C]",
        content: [
            {
                heading: "غذای متنوع و کافی",
                text: "مادر شیرده بهتر است از غذاهای متنوع مانند سبزیجات، میوه‌ها، حبوبات، تخم‌مرغ، لبنیات و منابع پروتین استفاده کند. غذای خاصی برای همه مادران ضروری نیست و محدودیت غذایی بی‌دلیل توصیه نمی‌شود.",
            },
            {
                heading: "آب و مایعات",
                text: "مطابق تشنگی آب بنوشید و در زمان شیردهی یک گیلاس آب در دسترس داشته باشید. نیازی نیست خود را مجبور به نوشیدن مقدار بسیار زیاد آب کنید.",
            },
            {
                heading: "استراحت و حمایت خانواده",
                text: "مادر پس از زایمان به خواب، استراحت و کمک خانواده نیاز دارد. اعضای خانواده می‌توانند در کارهای خانه، آماده‌کردن غذا و مراقبت از مادر کمک کنند تا او فرصت شیردهی و استراحت داشته باشد.",
            },
            {
                heading: "دارو و شیردهی",
                text: "پیش از استفاده از دوا، دواهای گیاهی یا مکمل‌ها، به داکتر یا داروساز بگویید که شیر می‌دهید. بسیاری از دواها با شیردهی سازگار اند، اما بعضی دواها نیاز به بررسی دارند. دوا را خودسرانه قطع نکنید.",
            },
        ],
        tip: "مادر شیرده نباید برای کاهش وزن سریع، غذای خود را به شکل شدید محدود کند.",
    },
    {
        id: "danger",
        number: "۱۲",
        category: "سلامت و ایمنی",
        title: "چه وقت باید به داکتر مراجعه کنیم؟",
        subtitle: "نشانه‌هایی که نباید نادیده گرفته شوند",
        icon: ShieldCheck,
        color: "bg-[#FCEEF0] text-[#B66D7D]",
        content: [
            {
                heading: "نشانه‌های خطر در نوزاد",
                text: "اگر نوزاد شیر نمی‌خورد یا نمی‌تواند شیر بخورد، بسیار خواب‌آلود است و به سختی بیدار می‌شود، نفس‌تنگی دارد، تشنج می‌کند، تب دارد یا بدنش بیش از حد سرد است، فوراً به مرکز صحی مراجعه کنید. زردی شدید، به‌ویژه در روز اول تولد یا همراه با بی‌حالی و تغذیه ضعیف، نیز نیاز به بررسی فوری دارد.",
            },
            {
                heading: "نشانه‌های خطر در مادر",
                text: "تب همراه با درد و سرخی پستان، درد شدید، توده دردناک که بهتر نمی‌شود، ترشح چرکی یا بدترشدن حال عمومی نیاز به معاینه دارد. خون‌ریزی شدید پس از زایمان، سردرد شدید، درد قفسه سینه یا نفس‌تنگی نیز وضعیت عاجل است.",
            },
            {
                heading: "کمک گرفتن",
                text: "در صورت مشاهده نشانه‌های خطر، منتظر بهترشدن خودبه‌خودی نمانید. به نزدیک‌ترین مرکز صحی یا شفاخانه مراجعه کنید و در صورت وضعیت عاجل از خدمات عاجل محل کمک بگیرید.",
            },
        ],
        tip: "این صفحه جای معاینه داکتر را نمی‌گیرد. در صورت مشاهده نشانه‌های خطر، مراجعه را به تأخیر نیندازید.",
    },
    {
        id: "weaning",
        number: "۱۳",
        category: "ادامه شیردهی",
        title: "شیردهی پس از شش ماهگی و زمان قطع آن",
        subtitle: "غذای کمکی در کنار شیر مادر",
        icon: CalendarDays,
        color: "bg-[#EAF1F8] text-[#6685A5]",
        content: [
            {
                heading: "آغاز غذای کمکی",
                text: "از شش ماهگی، در کنار شیر مادر غذاهای کمکی مناسب سن نوزاد را آغاز کنید. غذا باید نرم، پاک و مغذی باشد. به تدریج تنوع و مقدار غذا را مطابق رشد و توانایی کودک افزایش دهید.",
            },
            {
                heading: "ادامه شیردهی",
                text: "با آغاز غذای کمکی، شیر مادر را قطع نکنید. شیردهی همچنان منبع مهم تغذیه و محافظت برای کودک است.",
            },
            {
                heading: "قطع تدریجی شیردهی",
                text: "اگر مادر و کودک آماده قطع شیردهی باشند، بهتر است این کار به تدریج انجام شود؛ مثلاً یک وعده را کم کنید و به بدن مادر و نیاز کودک فرصت سازگاری بدهید. قطع ناگهانی ممکن است سبب پُری و درد پستان شود.",
            },
        ],
        tip: "سازمان جهانی صحت ادامه شیردهی تا دو سالگی و پس از آن را در کنار غذای کمکی مناسب توصیه می‌کند.",
    },
];

const videos = [
    {
        id: "RiEa0NrpSek",
        title: "وضعیت‌های مختلف شیردهی",
        description: "آشنایی با روش‌های گرفتن نوزاد و وضعیت مناسب هنگام شیردهی.",
        duration: "آموزشی",
        label: "وضعیت مادر و نوزاد",
    },
    {
        id: "Uu3VbeO7nw8",
        title: "چگونه نوزاد را درست در آغوش بگیریم؟",
        description: "آموزش وضعیت‌های گوناگون و نکته‌های گرفتن درست پستان.",
        duration: "آموزشی",
        label: "گرفتن درست پستان",
    },
];

const categories = [
    "همه موضوعات",
    "آغاز شیردهی",
    "فواید شیردهی",
    "روش شیردهی",
    "تغذیه نوزاد",
    "تولید شیر",
    "مشکلات شیردهی",
    "مراقبت از مادر",
    "سلامت و ایمنی",
    "ادامه شیردهی",
];

export default function BreastfeedingCare() {
    const [activeCategory, setActiveCategory] = useState("همه موضوعات");
    const [opened, setOpened] = useState<string | null>("first-feed");
    const [activeVideo, setActiveVideo] = useState<string | null>(null);

    const filteredTopics =
        activeCategory === "همه موضوعات"
            ? topics
            : topics.filter((topic) => topic.category === activeCategory);

    const selectedVideo = videos.find((video) => video.id === activeVideo);

    return (
        <main dir="rtl" className="min-h-screen bg-[#FBF9F6] text-[#302B36]">
            {/* Hero */}
            <section className="relative overflow-hidden px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#AFA0C8]/20 blur-3xl" />
                <div className="absolute -bottom-28 left-0 h-80 w-80 rounded-full bg-[#9EB7A5]/20 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#AFA0C8]/40 bg-white/70 px-4 py-2 text-sm text-[#62527A]">
                            <Heart size={16} />
                            راهنمای مادر و نوزاد
                        </div>

                        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.5] tracking-tight md:text-6xl">
                            شیردهی؛
                            <span className="block text-[#62527A]">
                                آغاز یک پیوند شیرین
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-9 text-[#706A75] md:text-lg">
                            از نخستین شیر پس از تولد تا تغذیه کودک در ماه‌های بعد؛ در این
                            بخش با روش درست شیردهی، فواید شیر مادر، مشکلات رایج و مراقبت از
                            مادر و نوزاد آشنا شوید.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="#learning"
                                className="inline-flex items-center gap-2 rounded-2xl bg-[#62527A] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#62527A]/20 transition hover:-translate-y-0.5 hover:bg-[#514267]"
                            >
                                شروع آموزش
                                <ArrowLeft size={18} />
                            </a>
                            <a
                                href="#videos"
                                className="inline-flex items-center gap-2 rounded-2xl border border-[#62527A]/20 bg-white px-6 py-3.5 font-semibold text-[#62527A] transition hover:bg-[#F1EAF8]"
                            >
                                <Play size={17} />
                                دیدن ویدیوها
                            </a>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-7 border-t border-[#62527A]/10 pt-7">
                            <div>
                                <p className="text-2xl font-extrabold text-[#62527A]">۶ ماه</p>
                                <p className="mt-1 text-sm text-[#817A86]">شیردهی انحصاری</p>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-[#62527A]">۲ سال+</p>
                                <p className="mt-1 text-sm text-[#817A86]">ادامه شیردهی</p>
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-[#62527A]">۲۴/۷</p>
                                <p className="mt-1 text-sm text-[#817A86]">بر اساس نیاز نوزاد</p>
                            </div>
                        </div>
                    </div>

                    {/* Decorative visual */}
                    <div className="relative mx-auto w-full max-w-md">
                        <div className="relative aspect-square overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#EDE5F5] via-[#F5EDF0] to-[#E7F0E9] p-7">
                            <div className="absolute right-8 top-8 h-20 w-20 rounded-full bg-white/50 blur-xl" />
                            <div className="absolute bottom-8 left-8 h-28 w-28 rounded-full bg-[#9EB7A5]/30 blur-2xl" />

                            <div className="relative flex h-full flex-col items-center justify-center">
                                <div className="flex h-52 w-52 items-center justify-center rounded-full border border-white/80 bg-white/50 shadow-xl shadow-[#62527A]/10">
                                    <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#62527A] text-white shadow-inner">
                                        <div className="text-center">
                                            <Heart size={54} strokeWidth={1.4} className="mx-auto" />
                                            <p className="mt-2 text-sm font-semibold">مادر و نوزاد</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute right-0 top-1/4 rounded-2xl bg-white px-4 py-3 shadow-lg">
                                    <div className="flex items-center gap-2 text-sm font-semibold text-[#62527A]">
                                        <Droplets size={17} />
                                        شیر مادر
                                    </div>
                                </div>

                                <div className="absolute bottom-10 left-0 rounded-2xl bg-white px-4 py-3 shadow-lg">
                                    <div className="flex items-center gap-2 text-sm font-semibold text-[#648D79]">
                                        <ShieldCheck size={17} />
                                        رشد و محافظت
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-5 right-8 rounded-2xl border border-white bg-white/90 px-5 py-3 shadow-lg">
                            <p className="text-sm font-bold text-[#62527A]">
                                هر قطره شیر، ارزشمند است
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick facts */}
            <section className="px-5 md:px-10">
                <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        {
                            icon: Clock3,
                            title: "ساعت اول تولد",
                            text: "در صورت امکان، شیردهی را زود آغاز کنید.",
                        },
                        {
                            icon: Milk,
                            title: "شش ماه نخست",
                            text: "فقط شیر مادر، بدون آب و غذای دیگر.",
                        },
                        {
                            icon: Baby,
                            title: "از شش ماهگی",
                            text: "غذای کمکی را همراه شیر مادر آغاز کنید.",
                        },
                        {
                            icon: HeartHandshake,
                            title: "تا دو سال و بیشتر",
                            text: "شیردهی را در کنار غذای مناسب ادامه دهید.",
                        },
                    ].map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.title}
                                className="rounded-3xl border border-[#62527A]/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#62527A]/5"
                            >
                                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1EAF8] text-[#62527A]">
                                    <Icon size={21} />
                                </div>
                                <h3 className="font-bold">{item.title}</h3>
                                <p className="mt-2 text-sm leading-7 text-[#817A86]">
                                    {item.text}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Benefits */}
            <section className="px-5 py-20 md:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-9 max-w-2xl">
                        <span className="text-sm font-bold text-[#648D79]">
                            چرا شیر مادر؟
                        </span>
                        <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                            فواید شیردهی برای هر دو
                        </h2>
                        <p className="mt-4 leading-8 text-[#817A86]">
                            شیر مادر تنها غذا نیست؛ منبعی از مواد غذایی و عوامل دفاعی است
                            که به رشد و سلامت نوزاد کمک می‌کند.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <div className="rounded-[2rem] bg-[#62527A] p-7 text-white md:p-9">
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                                <Baby size={28} />
                            </div>
                            <h3 className="text-2xl font-bold">برای نوزاد</h3>
                            <ul className="mt-6 space-y-4 text-sm leading-7 text-white/85">
                                {[
                                    "فراهم‌کردن مواد غذایی مناسب برای رشد",
                                    "کمک به محافظت در برابر برخی عفونت‌ها",
                                    "هضم آسان و متناسب با معده نوزاد",
                                    "کمک به رشد و تکامل سالم",
                                    "تقویت رابطه عاطفی با مادر",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3">
                                        <CheckCircle2 size={18} className="mt-1 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="rounded-[2rem] bg-[#EAF3EF] p-7 md:p-9">
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#648D79]">
                                <Heart size={28} />
                            </div>
                            <h3 className="text-2xl font-bold text-[#385B4B]">برای مادر</h3>
                            <ul className="mt-6 space-y-4 text-sm leading-7 text-[#526E61]">
                                {[
                                    "کمک به جمع‌شدن رحم پس از زایمان",
                                    "ارتباط با کاهش خطر سرطان پستان و تخمدان",
                                    "کمک به ایجاد پیوند عاطفی با نوزاد",
                                    "آماده و در دسترس بودن شیر",
                                    "کاهش هزینه‌های تهیه غذای نوزاد",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3">
                                        <CheckCircle2 size={18} className="mt-1 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Learning topics */}
            <section id="learning" className="bg-white px-5 py-20 md:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <span className="text-sm font-bold text-[#62527A]">
                                کتابخانه آموزشی مادر
                            </span>
                            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                                همه آنچه درباره شیردهی باید بدانید
                            </h2>
                            <p className="mt-4 max-w-2xl leading-8 text-[#817A86]">
                                موضوع مورد نظر خود را انتخاب کنید و راهنمای آن را در همین
                                صفحه بخوانید.
                            </p>
                        </div>
                        <div className="rounded-2xl bg-[#F1EAF8] px-5 py-3 text-sm font-semibold text-[#62527A]">
                            {topics.length} موضوع آموزشی
                        </div>
                    </div>

                    {/* Category filters */}
                    <div className="mt-9 flex gap-2 overflow-x-auto pb-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => {
                                    setActiveCategory(category);
                                    const firstTopic =
                                        category === "همه موضوعات"
                                            ? topics[0]
                                            : topics.find((topic) => topic.category === category);
                                    setOpened(firstTopic?.id ?? null);
                                }}
                                className={`shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition ${activeCategory === category
                                        ? "bg-[#62527A] text-white shadow-md shadow-[#62527A]/15"
                                        : "bg-[#FBF9F6] text-[#766F7B] hover:bg-[#F1EAF8]"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Topics list */}
                    <div className="mt-7 space-y-4">
                        {filteredTopics.map((topic) => {
                            const Icon = topic.icon;
                            const isOpen = opened === topic.id;

                            return (
                                <article
                                    key={topic.id}
                                    className={`overflow-hidden rounded-[1.75rem] border transition ${isOpen
                                            ? "border-[#AFA0C8]/50 bg-[#FBF9F6] shadow-lg shadow-[#62527A]/5"
                                            : "border-[#62527A]/10 bg-white hover:border-[#AFA0C8]/60"
                                        }`}
                                >
                                    <button
                                        onClick={() => setOpened(isOpen ? null : topic.id)}
                                        className="flex w-full items-center gap-4 p-5 text-right md:p-6"
                                        aria-expanded={isOpen}
                                    >
                                        <div
                                            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${topic.color}`}
                                        >
                                            <Icon size={25} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="mb-1 flex flex-wrap items-center gap-2">
                                                <span className="text-xs font-bold text-[#AFA0C8]">
                                                    {topic.number}
                                                </span>
                                                <span className="text-xs text-[#948C98]">
                                                    {topic.category}
                                                </span>
                                            </div>
                                            <h3 className="text-base font-bold md:text-lg">
                                                {topic.title}
                                            </h3>
                                            <p className="mt-1 text-sm text-[#948C98]">
                                                {topic.subtitle}
                                            </p>
                                        </div>

                                        <div className="shrink-0 rounded-full bg-white p-2 text-[#62527A]">
                                            {isOpen ? (
                                                <ChevronUp size={20} />
                                            ) : (
                                                <ChevronDown size={20} />
                                            )}
                                        </div>
                                    </button>

                                    {isOpen && (
                                        <div className="border-t border-[#62527A]/10 px-5 pb-6 pt-5 md:px-8">
                                            <div className="space-y-6">
                                                {topic.content.map((item) => (
                                                    <div key={item.heading}>
                                                        <h4 className="font-bold text-[#62527A]">
                                                            {item.heading}
                                                        </h4>
                                                        <p className="mt-2 text-sm leading-8 text-[#706A75] md:text-base">
                                                            {item.text}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#9EB7A5]/30 bg-[#EAF3EF] p-4">
                                                <Sparkles
                                                    size={19}
                                                    className="mt-1 shrink-0 text-[#648D79]"
                                                />
                                                <div>
                                                    <p className="text-sm font-bold text-[#476B59]">
                                                        نکته مهم
                                                    </p>
                                                    <p className="mt-1 text-sm leading-7 text-[#5E7869]">
                                                        {topic.tip}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Signs of enough milk */}
            <section className="px-5 py-20 md:px-10">
                <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
                    <div>
                        <span className="text-sm font-bold text-[#648D79]">
                            بررسی تغذیه نوزاد
                        </span>
                        <h2 className="mt-3 text-3xl font-extrabold leading-relaxed">
                            آیا نوزادم شیر کافی می‌گیرد؟
                        </h2>
                        <p className="mt-4 leading-8 text-[#817A86]">
                            برای اطمینان از تغذیه مناسب، فقط به گریه یا مدت شیردهی توجه
                            نکنید. چند نشانه را در کنار هم بررسی کنید.
                        </p>

                        <div className="mt-7 space-y-4">
                            {[
                                "پس از روز پنجم، در ۲۴ ساعت دست‌کم شش پوشک یک‌بارمصرف تر دارد.",
                                "هنگام شیردهی، مکیدن و بلعیدن شیر دیده یا شنیده می‌شود.",
                                "پس از تغذیه، بیشتر اوقات آرام و راضی به نظر می‌رسد.",
                                "وزن او در معاینات منظم مطابق انتظار افزایش می‌یابد.",
                            ].map((item) => (
                                <div key={item} className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={20}
                                        className="mt-1 shrink-0 text-[#648D79]"
                                    />
                                    <p className="text-sm leading-7 text-[#706A75]">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[2rem] bg-[#EAF3EF] p-7 md:p-9">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#648D79]">
                            <AlertTriangle size={27} />
                        </div>
                        <h3 className="mt-5 text-2xl font-bold text-[#385B4B]">
                            چه وقت باید کمک بگیرید؟
                        </h3>
                        <p className="mt-3 text-sm leading-8 text-[#526E61]">
                            اگر نوزاد شیر نمی‌خورد، بسیار خواب‌آلود است، به سختی بیدار
                            می‌شود، پوشک تر کم دارد یا وزن نمی‌گیرد، برای بررسی به داکتر
                            یا مرکز صحی مراجعه کنید.
                        </p>
                        <div className="mt-6 rounded-2xl bg-white/80 p-5">
                            <p className="font-bold text-[#B66D7D]">مراجعه فوری</p>
                            <p className="mt-2 text-sm leading-7 text-[#706A75]">
                                تب در نوزاد، نفس‌تنگی، تشنج، ناتوانی در شیرخوردن یا بی‌حالی
                                شدید نیاز به بررسی فوری دارد.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Videos */}
            <section id="videos" className="bg-[#302B36] px-5 py-20 text-white md:px-10">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <span className="text-sm font-bold text-[#C9B8E2]">
                                آموزش تصویری
                            </span>
                            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                                شیردهی را با ویدیو یاد بگیرید
                            </h2>
                            <p className="mt-4 max-w-2xl leading-8 text-white/60">
                                برای دیدن عملی وضعیت‌های مختلف شیردهی، ویدیوهای آموزشی زیر
                                را تماشا کنید.
                            </p>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-white/60">
                            <Play size={16} />
                            ویدیوهای آموزشی
                        </div>
                    </div>

                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        {videos.map((video, index) => (
                            <button
                                key={video.id}
                                onClick={() => setActiveVideo(video.id)}
                                className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.06] text-right transition hover:-translate-y-1 hover:bg-white/10"
                            >
                                <div className="relative aspect-video overflow-hidden bg-[#51465D]">
                                    <img
                                        src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                                        alt={video.title}
                                        className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#62527A] shadow-xl transition group-hover:scale-110">
                                            <Play size={26} fill="currentColor" />
                                        </span>
                                    </div>
                                    <span className="absolute right-4 top-4 rounded-full bg-[#62527A] px-3 py-1 text-xs font-semibold text-white">
                                        {video.label}
                                    </span>
                                </div>
                                <div className="p-6">
                                    <div className="text-xs text-[#C9B8E2]">
                                        ویدیوی {index + 1}
                                    </div>
                                    <h3 className="mt-2 text-xl font-bold">{video.title}</h3>
                                    <p className="mt-3 text-sm leading-7 text-white/60">
                                        {video.description}
                                    </p>
                                    <div className="mt-5 flex items-center justify-between">
                                        <span className="text-sm font-semibold text-[#C9B8E2]">
                                            پخش ویدیو
                                        </span>
                                        <ArrowLeft
                                            size={18}
                                            className="text-[#C9B8E2] transition group-hover:-translate-x-1"
                                        />
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    <p className="mt-6 text-xs leading-6 text-white/40">
                        یادآوری: ویدیوهای فعلی به زبان انگلیسی‌اند. محتوای نوشتاری این
                        صفحه به دری افغانستان تهیه شده است.
                    </p>
                </div>
            </section>

            {/* FAQ */}
            <section className="px-5 py-20 md:px-10">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-9 text-center">
                        <span className="text-sm font-bold text-[#62527A]">
                            پرسش‌های رایج
                        </span>
                        <h2 className="mt-3 text-3xl font-extrabold">
                            مادران معمولاً چه می‌پرسند؟
                        </h2>
                    </div>

                    <div className="space-y-3">
                        {[
                            {
                                q: "آیا در شش ماه اول باید به نوزاد آب بدهم؟",
                                a: "در حالت معمول، خیر. شیر مادر آب مورد نیاز نوزاد را نیز فراهم می‌کند. آب یا مایعات دیگر را بدون دستور کارمند صحی ندهید.",
                            },
                            {
                                q: "اگر پستان‌هایم نرم باشد، یعنی شیرم کم شده است؟",
                                a: "نه لزوماً. نرم‌شدن پستان به تنهایی نشانه کمبود شیر نیست. پوشک‌های تر، بلعیدن شیر و وزن‌گیری نوزاد اهمیت بیشتری دارند.",
                            },
                            {
                                q: "آیا هنگام مریضی مادر باید شیردهی را قطع کند؟",
                                a: "در بسیاری از بیماری‌های معمول، شیردهی می‌تواند ادامه یابد؛ اما نوع بیماری و دوا اهمیت دارد. با داکتر مشوره کنید و پیش از مصرف دوا بگویید که شیر می‌دهید.",
                            },
                            {
                                q: "آیا شیردهی در شب هم ضروری است؟",
                                a: "بله. نوزاد باید در روز و شب بر اساس نشانه‌های گرسنگی شیر بخورد. شیردهی شبانه در هفته‌های نخست معمول است.",
                            },
                        ].map((item, index) => (
                            <FAQItem key={index} question={item.q} answer={item.a} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-5 pb-20 md:px-10">
                <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-l from-[#62527A] to-[#84739B] p-8 text-white md:p-12">
                    <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-2 text-sm text-white/70">
                                <Heart size={17} />
                                مادر، مراقبت از خودت نیز مهم است
                            </div>
                            <h2 className="mt-4 text-2xl font-extrabold leading-relaxed md:text-3xl">
                                برای مراقبت بهتر از مادر و نوزاد، آموزش را ادامه بدهید.
                            </h2>
                            <p className="mt-3 text-sm leading-8 text-white/70">
                                بخش‌های دیگر مادر را نیز ببینید و با آگاهی بیشتر از سلامت خود
                                و کودکتان مراقبت کنید.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/childbirth"
                                className="rounded-2xl bg-white px-5 py-3 font-semibold text-[#62527A] transition hover:bg-[#F1EAF8]"
                            >
                                مراقبت پس از زایمان
                            </Link>
                            <Link
                                href="/articles"
                                className="rounded-2xl border border-white/40 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                            >
                                مقالات صحی
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Video modal */}
            {selectedVideo && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                    onClick={() => setActiveVideo(null)}
                >
                    <div
                        className="w-full max-w-4xl overflow-hidden rounded-3xl bg-[#302B36] shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-center justify-between gap-4 p-4 text-white">
                            <div>
                                <h3 className="font-bold">{selectedVideo.title}</h3>
                                <p className="mt-1 text-xs text-white/50">
                                    ویدیوی آموزشی
                                </p>
                            </div>
                            <button
                                onClick={() => setActiveVideo(null)}
                                className="rounded-full bg-white/10 p-2 transition hover:bg-white/20"
                                aria-label="بستن ویدیو"
                            >
                                <X size={21} />
                            </button>
                        </div>
                        <div className="aspect-video bg-black">
                            <iframe
                                className="h-full w-full"
                                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                                title={selectedVideo.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

function FAQItem({
    question,
    answer,
}: {
    question: string;
    answer: string;
}) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="overflow-hidden rounded-2xl border border-[#62527A]/10 bg-white">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between gap-4 p-5 text-right"
                aria-expanded={isOpen}
            >
                <span className="font-semibold leading-7">{question}</span>
                <span className="shrink-0 rounded-full bg-[#F1EAF8] p-2 text-[#62527A]">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
            </button>
            {isOpen && (
                <div className="border-t border-[#62527A]/10 px-5 pb-5 pt-4">
                    <p className="text-sm leading-8 text-[#706A75]">{answer}</p>
                </div>
            )}
        </div>
    );
}