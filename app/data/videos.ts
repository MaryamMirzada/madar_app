export type EducationCategory = {
    id: string;
    title: string;
    description: string;
    icon: string;
};

export type EducationVideo = {
    id: number;
    title: string;
    description: string;
    category: string;
    youtubeId: string;
    duration: string;
    featured: boolean;
};

export const educationVideoCategories: EducationCategory[] = [
    {
        id: "all",
        title: "همه آموزش‌ها",
        description: "مشاهده تمام ویدیوهای آموزشی مادر و طفل",
        icon: "BookOpen",
    },
    {
        id: "prenatal",
        title: "مراقبت دوران بارداری",
        description: "مراقبت‌های ضروری در سه‌ماهه‌های بارداری",
        icon: "Baby",
    },
    {
        id: "nutrition",
        title: "تغذیه مادر",
        description: "تغذیه سالم و نیازهای غذایی مادر باردار",
        icon: "Apple",
    },
    {
        id: "danger-signs",
        title: "علایم خطر در بارداری",
        description: "شناخت نشانه‌هایی که به رسیدگی فوری نیاز دارند",
        icon: "ShieldAlert",
    },
    {
        id: "childbirth",
        title: "آمادگی برای زایمان",
        description: "مراحل زایمان و آمادگی برای تولد طفل",
        icon: "Hospital",
    },
    {
        id: "breastfeeding",
        title: "شیردهی و تغذیه نوزاد",
        description: "روش صحیح شیردهی و اهمیت شیر مادر",
        icon: "Milk",
    },
    {
        id: "child-care",
        title: "مراقبت از نوزاد",
        description: "مراقبت‌های روزانه و حفظ سلامت نوزاد",
        icon: "Heart",
    },
    {
        id: "postnatal",
        title: "مراقبت پس از زایمان",
        description: "سلامت جسمی مادر در دوران پس از زایمان",
        icon: "Activity",
    },
    {
        id: "mental-health",
        title: "سلامت روان مادر",
        description: "آگاهی درباره افسردگی و سلامت روان پس از زایمان",
        icon: "Brain",
    },
    {
        id: "vaccination",
        title: "واکسیناسیون طفل",
        description: "آشنایی با اهمیت واکسین‌ها و برنامه واکسیناسیون",
        icon: "Syringe",
    },
    {
        id: "child-growth",
        title: "رشد و تکامل طفل",
        description: "شناخت مراحل رشد جسمی و ذهنی کودک",
        icon: "Baby",
    },
    {
        id: "family-planning",
        title: "تنظیم خانواده",
        description: "آگاهی درباره فاصله مناسب میان بارداری‌ها",
        icon: "Users",
    },
];

export const educationVideos: EducationVideo[] = [
    // مراقبت دوران بارداری
    {
        id: 1,
        title: "آشنایی با مراقبت‌های دوران بارداری",
        description:
            "با اهمیت مراقبت‌های دوران بارداری، معاینات منظم و نکات مهم برای حفظ سلامت مادر و جنین آشنا شوید.",
        category: "prenatal",
        youtubeId: "gG7hfkpFVb8",
        duration: "ویدیوی آموزشی",
        featured: true,
    },
    {
        id: 2,
        title: "آشنایی با حرکات جنین در دوران بارداری",
        description:
            "در این آموزش درباره اهمیت توجه به حرکات جنین و ضرورت مراجعه به مرکز صحی در صورت کاهش یا تغییر نگران‌کننده حرکات آن آگاهی حاصل می‌کنید.",
        category: "prenatal",
        youtubeId: "H_NEipnNEaM",
        duration: "ویدیوی آموزشی",
        featured: true,
    },

    // تغذیه مادر
    {
        id: 3,
        title: "تغذیه سالم در دوران بارداری",
        description:
            "با اهمیت تغذیه متوازن، مصرف مواد غذایی متنوع و نقش تغذیه مناسب در سلامت مادر و رشد جنین آشنا شوید.",
        category: "nutrition",
        youtubeId: "9Dvu-02sYP4",
        duration: "ویدیوی آموزشی",
        featured: false,
    },

    // آمادگی برای زایمان
    {
        id: 4,
        title: "مراحل زایمان طبیعی به زبان دری",
        description:
            "با مراحل مختلف زایمان طبیعی و اتفاقاتی که ممکن است مادر در جریان زایمان تجربه کند آشنا شوید.",
        category: "childbirth",
        youtubeId: "OHG5nYSkkSk",
        duration: "ویدیوی آموزشی",
        featured: true,
    },
    {
        id: 5,
        title: "آشنایی با مراحل زایمان",
        description:
            "این ویدیو مراحل زایمان و تغییراتی را که در جریان تولد طفل اتفاق می‌افتد توضیح می‌دهد.",
        category: "childbirth",
        youtubeId: "zroc6XF0bDQ",
        duration: "ویدیوی آموزشی",
        featured: false,
    },
    {
        id: 6,
        title: "شناخت نشانه‌های شروع زایمان",
        description:
            "با نشانه‌های شروع زایمان و اهمیت تشخیص زمان مناسب مراجعه به مرکز صحی آشنا شوید.",
        category: "childbirth",
        youtubeId: "3hHuigGpn4o",
        duration: "ویدیوی آموزشی",
        featured: false,
    },
    {
        id: 7,
        title: "مراحل فعال زایمان و تولد طفل",
        description:
            "آموزشی درباره مرحله فعال زایمان، مرحله دوم و روند تولد طفل.",
        category: "childbirth",
        youtubeId: "Vx5dHo5fKGo",
        duration: "ویدیوی آموزشی",
        featured: false,
    },

    // شیردهی
    {
        id: 8,
        title: "آموزش شیردهی و تغذیه نوزاد",
        description:
            "با اهمیت شیر مادر، تغذیه نوزاد در ماه‌های نخست زندگی و نکات اساسی شیردهی آشنا شوید.",
        category: "breastfeeding",
        youtubeId: "WwCT07NPdXg",
        duration: "ویدیوی آموزشی",
        featured: true,
    },
    {
        id: 9,
        title: "آشنایی با شیردهی پاسخگو",
        description:
            "در این آموزش با مفهوم شیردهی پاسخگو و توجه به نشانه‌های گرسنگی و نیازهای نوزاد آشنا می‌شوید.",
        category: "breastfeeding",
        youtubeId: "NeOyJWbNuZU",
        duration: "ویدیوی آموزشی",
        featured: false,
    },
    {
        id: 10,
        title: "آموزش دوشیدن دستی شیر مادر",
        description:
            "با روش دوشیدن دستی شیر مادر و نکات مهم مربوط به این روش آشنا شوید.",
        category: "breastfeeding",
        youtubeId: "4rc4SEfqtSE",
        duration: "ویدیوی آموزشی",
        featured: false,
    },

    // مراقبت از نوزاد
    {
        id: 11,
        title: "مراقبت‌های اولیه از نوزاد",
        description:
            "با اصول مراقبت روزانه از نوزاد و نکات مهم برای حفظ سلامت او آشنا شوید.",
        category: "child-care",
        youtubeId: "z1ghgcbTkrQ",
        duration: "ویدیوی آموزشی",
        featured: true,
    },

    // سلامت روان مادر
    {
        id: 12,
        title: "شناخت علایم افسردگی پس از زایمان",
        description:
            "با نشانه‌های احتمالی افسردگی پس از زایمان و اهمیت دریافت کمک تخصصی برای سلامت روان مادر آشنا شوید.",
        category: "mental-health",
        youtubeId: "kcgi30JKFQY",
        duration: "ویدیوی آموزشی",
        featured: false,
    },
];